import { act, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { InstagramEmbed } from '../../src/components/InstagramEmbed';
import { portfolio } from '../../src/data/portfolio';
import { EMBED_TIMEOUT_MS } from '../../src/hooks/useInstagramEmbed';
import * as observability from '../../src/utils/observability';

const item = portfolio[0];
if (!item) throw new Error('portfólio vazio');

describe('InstagramEmbed', () => {
  let notify: () => void;

  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          notify = () => callback([{ isIntersecting: true }]);
        }
        observe() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    // Um script ainda pendente ficaria memorizado e vazaria para o próximo teste.
    document.querySelector('script')?.dispatchEvent(new Event('error'));
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    delete window.instgrm;
    document.body.replaceChildren();
  });

  it('só carrega o script depois de entrar na viewport', () => {
    render(<InstagramEmbed item={item} />);
    expect(document.querySelector('script[src*="embed.js"]')).toBeNull();
    expect(screen.getByTestId('embed-skeleton')).toBeInTheDocument();
    act(() => notify());
    expect(document.querySelector('script[src*="embed.js"]')).not.toBeNull();
  });

  it('mostra o fallback e reporta quando o script é bloqueado', async () => {
    const report = vi.spyOn(observability, 'reportEmbedFailure');
    render(<InstagramEmbed item={item} />);
    act(() => notify());
    act(() => {
      document.querySelector('script')?.dispatchEvent(new Event('error'));
    });
    const link = await screen.findByRole('link', { name: 'Ver o post no Instagram' });
    expect(link).toHaveAttribute('href', item.instagramUrl);
    expect(report).toHaveBeenCalledWith(item.embedUrl, 'script');
  });

  it('cai no fallback por tempo esgotado', async () => {
    vi.useFakeTimers();
    window.instgrm = { Embeds: { process: vi.fn() } };
    const report = vi.spyOn(observability, 'reportEmbedFailure');
    render(<InstagramEmbed item={{ ...item, previewSrc: '/previews/a.webp' }} />);
    act(() => notify());
    await act(() => vi.advanceTimersByTimeAsync(EMBED_TIMEOUT_MS));
    expect(report).toHaveBeenCalledWith(item.embedUrl, 'timeout');
    expect(screen.getByRole('img', { name: item.title })).toBeInTheDocument();
  });

  it('recupera um embed que responde depois do tempo limite', async () => {
    vi.useFakeTimers();
    window.instgrm = {
      Embeds: {
        process: () => {
          document.querySelector('.embed__host')?.append(document.createElement('iframe'));
        },
      },
    };
    const { container } = render(<InstagramEmbed item={item} />);
    act(() => notify());
    await act(() => vi.advanceTimersByTimeAsync(EMBED_TIMEOUT_MS));
    expect(container.querySelector('.embed')).toHaveAttribute('data-status', 'failed');
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          origin: 'https://www.instagram.com',
          source: container.querySelector('iframe')?.contentWindow,
          data: '{"type":"MEASURE"}',
        }),
      );
    });
    expect(container.querySelector('.embed')).toHaveAttribute('data-status', 'ready');
  });

  it('fica pronto quando o iframe oficial envia MEASURE', async () => {
    const process = vi.fn(() => {
      document.querySelector('.embed__host')?.append(document.createElement('iframe'));
    });
    window.instgrm = { Embeds: { process } };
    const { container } = render(<InstagramEmbed item={item} />);
    act(() => notify());
    await waitFor(() => expect(process).toHaveBeenCalled());
    const frame = container.querySelector('iframe');
    const send = (origin: string) =>
      act(() => {
        window.dispatchEvent(
          new MessageEvent('message', {
            origin,
            source: frame?.contentWindow,
            data: '{"type":"MEASURE"}',
          }),
        );
      });
    send('https://exemplo.test');
    expect(container.querySelector('.embed')).toHaveAttribute('data-status', 'loading');
    send('https://www.instagram.com');
    expect(container.querySelector('.embed')).toHaveAttribute('data-status', 'ready');
  });
});

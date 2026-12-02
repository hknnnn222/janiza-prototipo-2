import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../../src/App';
import { ErrorBoundary } from '../../src/components/ErrorBoundary';
import { portfolio } from '../../src/data/portfolio';
import { studio } from '../../src/data/studio';

const item = portfolio[0];
if (!item) throw new Error('portfólio vazio');

const textOf = (link: HTMLElement) =>
  new URL(link.getAttribute('href') ?? '').searchParams.get('text');

describe('página resumida', () => {
  it('começa só com os botões, sem carregar galeria nem calendário', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Agendar pelo WhatsApp' })).toHaveAttribute(
      'href',
      expect.stringContaining(`https://wa.me/${studio.whatsappNumber}?text=`),
    );
    expect(screen.getByRole('link', { name: 'Ver o Instagram' })).toHaveAttribute(
      'href',
      studio.instagramProfileUrl,
    );
    for (const name of ['Escolher dia e horário', 'Trabalhos reais', 'Procedimentos']) {
      expect(screen.getByRole('button', { name })).toHaveAttribute('aria-expanded', 'false');
    }
    expect(screen.queryByTestId(item.id)).not.toBeInTheDocument();
  });

  it('abre um painel por vez', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Trabalhos reais' }));
    expect(screen.getAllByRole('region', { name: 'Trabalhos reais' }).length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: 'Procedimentos' }));
    expect(screen.getByRole('button', { name: 'Trabalhos reais' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await waitFor(() => expect(screen.queryByTestId(item.id)).not.toBeInTheDocument());
    await userEvent.click(screen.getByRole('button', { name: 'Procedimentos' }));
    await waitFor(() =>
      expect(screen.queryAllByRole('region', { name: 'Procedimentos' })).toEqual([]),
    );
  });

  it('filtra a galeria por técnica', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Trabalhos reais' }));
    await userEvent.click(screen.getByRole('button', { name: 'Blindagem' }));
    await waitFor(() => expect(screen.queryByTestId('trabalho-01')).not.toBeInTheDocument());
    expect(screen.getByTestId('trabalho-02')).toBeInTheDocument();
  });

  it('liga cada trabalho à sua mensagem', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Trabalhos reais' }));
    const card = screen.getByTestId(item.id);
    const link = within(card).getByRole('link', { name: `Agendar a partir do ${item.title}` });
    expect(textOf(link)).toBe(item.whatsappMessage);
  });
});

function Broken(): never {
  throw new Error('falha');
}

describe('ErrorBoundary', () => {
  it('exibe o fallback quando um filho quebra', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ErrorBoundary fallback={<p>reserva</p>}>
        <Broken />
      </ErrorBoundary>,
    );
    expect(screen.getByText('reserva')).toBeInTheDocument();
  });
});

import { describe, expect, it, vi } from 'vitest';

const sentry = vi.hoisted(() => ({ init: vi.fn(), captureException: vi.fn() }));
vi.mock('@sentry/react', () => sentry);

describe('observability', () => {
  it('não envia nada sem DSN e envia com DSN', async () => {
    const { initObservability, reportEmbedFailure } = await import('../../src/utils/observability');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    initObservability(undefined);
    reportEmbedFailure('url', 'script');
    expect(sentry.init).not.toHaveBeenCalled();

    initObservability('https://chave@exemplo.test/1');
    reportEmbedFailure('url', 'timeout');
    await vi.waitFor(() => expect(sentry.captureException).toHaveBeenCalledTimes(1));
    expect(sentry.captureException).toHaveBeenCalledWith(expect.any(Error), {
      tags: { embedUrl: 'url', reason: 'timeout' },
    });
  });
});

type SentryModule = typeof import('./sentryClient');

let client: Promise<SentryModule> | null = null;

/** Sem VITE_SENTRY_DSN nada é carregado nem enviado. */
export function initObservability(dsn: string | undefined): void {
  if (!dsn) return;
  client = import('./sentryClient').then((module) => {
    module.start(dsn);
    return module;
  });
}

export function reportError(error: unknown, context: Record<string, string> = {}): void {
  if (!client) {
    if (import.meta.env.DEV) console.error(error, context);
    return;
  }
  void client.then((module) => module.capture(error, context)).catch(() => undefined);
}

export function reportEmbedFailure(embedUrl: string, reason: 'script' | 'timeout'): void {
  reportError(new Error(`Falha no embed do Instagram: ${reason}`), { embedUrl, reason });
}

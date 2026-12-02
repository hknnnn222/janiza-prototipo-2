import { captureException, init } from '@sentry/react';

export function start(dsn: string): void {
  init({
    dsn,
    environment: import.meta.env.MODE,
    dataCollection: { userInfo: false, cookies: false, httpHeaders: false, httpBodies: [] },
  });
}

export function capture(error: unknown, context: Record<string, string>): void {
  captureException(error, { tags: context });
}

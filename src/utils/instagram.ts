const SCRIPT_URL = 'https://www.instagram.com/embed.js';
export const INSTAGRAM_ORIGIN = 'https://www.instagram.com';

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

let pending: Promise<void> | null = null;

/** Carrega o script oficial uma única vez. Em falha, permite nova tentativa. */
export function loadInstagramScript(): Promise<void> {
  if (window.instgrm) return Promise.resolve();
  pending ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      pending = null;
      reject(new Error('embed.js bloqueado ou indisponível'));
    };
    document.body.append(script);
  });
  return pending;
}

/** O iframe oficial avisa a própria altura por postMessage quando renderiza. */
export function isEmbedMeasureMessage(data: unknown): boolean {
  let payload = data;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      return false;
    }
  }
  return (
    typeof payload === 'object' &&
    payload !== null &&
    (payload as { type?: unknown }).type === 'MEASURE'
  );
}

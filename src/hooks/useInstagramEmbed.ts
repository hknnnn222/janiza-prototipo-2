import { useEffect, useRef, useState } from 'react';
import { INSTAGRAM_ORIGIN, isEmbedMeasureMessage, loadInstagramScript } from '../utils/instagram';
import { reportEmbedFailure } from '../utils/observability';

export type EmbedStatus = 'loading' | 'ready' | 'failed';

export const EMBED_TIMEOUT_MS = 9000;

/**
 * O embed.js troca o blockquote por um iframe. Esse DOM é criado aqui, fora do React,
 * para que o React nunca tente reconciliar nós que o script removeu.
 */
export function useInstagramEmbed(embedUrl: string, title: string, enabled: boolean) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<EmbedStatus>('loading');

  useEffect(() => {
    const host = hostRef.current;
    if (!enabled || !host) return;

    const permalink = embedUrl.replace(/embed\/$/, '');
    const quote = document.createElement('blockquote');
    quote.className = 'instagram-media';
    quote.dataset.instgrmPermalink = permalink;
    quote.dataset.instgrmVersion = '14';
    quote.dataset.instgrmCaptioned = '';
    host.replaceChildren(quote);
    setStatus('loading');

    let settled = false;
    const fail = (reason: 'script' | 'timeout') => {
      // Só reporta uma vez. Um MEASURE tardio (rede lenta) ainda recupera o embed.
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      setStatus('failed');
      reportEmbedFailure(embedUrl, reason);
    };
    const timer = window.setTimeout(() => fail('timeout'), EMBED_TIMEOUT_MS);

    const onMessage = (event: MessageEvent) => {
      const frame = host.querySelector('iframe');
      if (event.origin !== INSTAGRAM_ORIGIN || !frame || event.source !== frame.contentWindow) {
        return;
      }
      if (!isEmbedMeasureMessage(event.data)) return;
      settled = true;
      window.clearTimeout(timer);
      frame.title = `Post do Instagram: ${title}`;
      setStatus('ready');
    };
    window.addEventListener('message', onMessage);

    loadInstagramScript().then(
      () => window.instgrm?.Embeds.process(),
      () => fail('script'),
    );

    return () => {
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      host.replaceChildren();
    };
  }, [embedUrl, title, enabled]);

  return { hostRef, status };
}

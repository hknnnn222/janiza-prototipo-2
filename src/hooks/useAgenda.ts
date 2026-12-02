import { useEffect, useState } from 'react';
import { type AgendaDay, parseAgenda } from '../utils/agenda';
import { reportError } from '../utils/observability';

export type Agenda =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; days: AgendaDay[] };

const TIMEOUT_MS = 9000;

/** Busca ao abrir a página e de novo quando a cliente volta para a aba. */
export function useAgenda(url: string): Agenda {
  const [agenda, setAgenda] = useState<Agenda>({ status: 'loading' });

  useEffect(() => {
    // Sem link configurado não há horários: nunca se inventa disponibilidade.
    if (!url) {
      setAgenda({ status: 'ready', days: [] });
      return;
    }
    let active = true;
    const load = async () => {
      try {
        const response = await fetch(url, {
          cache: 'no-store',
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (!response.ok) throw new Error(`Agenda respondeu ${response.status}`);
        const days = parseAgenda(await response.text(), new Date());
        if (active) setAgenda({ status: 'ready', days });
      } catch (error) {
        reportError(error, { kind: 'agenda' });
        // Uma atualização que falha não apaga o que já estava na tela.
        if (active) {
          setAgenda((current) => (current.status === 'ready' ? current : { status: 'error' }));
        }
      }
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') void load();
    };
    void load();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [url]);

  return agenda;
}

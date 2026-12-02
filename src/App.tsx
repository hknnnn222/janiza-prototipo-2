import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { BookingBuilder, type BookingDraft } from './components/BookingBuilder';
import { Disclosure } from './components/Disclosure';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Gallery } from './components/Gallery';
import { ServiceCatalog } from './components/ServiceCatalog';
import { WhatsAppLink } from './components/WhatsAppLink';
import { agendaCsvUrl } from './data/agenda';
import { portfolio } from './data/portfolio';
import { services } from './data/services';
import { studio } from './data/studio';
import { useAgenda } from './hooks/useAgenda';

type PanelId = 'agendar' | 'trabalhos' | 'procedimentos';

const emptyDraft: BookingDraft = { serviceId: '', date: '', time: '', reference: '' };
const PANELS: readonly PanelId[] = ['agendar', 'trabalhos', 'procedimentos'];

function panelFromHash(): PanelId | null {
  const id = window.location.hash.slice(1);
  return PANELS.find((panel) => panel === id) ?? null;
}

/** Espera o painel anterior fechar e leva o gatilho do novo para o topo da tela. */
function revealTrigger(id: PanelId) {
  window.setTimeout(() => {
    document.getElementById(`${id}-gatilho`)?.scrollIntoView?.({ behavior: 'smooth' });
  }, 260);
}

export function App({ agendaUrl = agendaCsvUrl }: { agendaUrl?: string }) {
  const agenda = useAgenda(agendaUrl);
  const [draft, setDraft] = useState(emptyDraft);
  const [open, setOpen] = useState<PanelId | null>(panelFromHash);

  // Links como /#agendar já abrem com o painel aberto e rolam até ele.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.({ behavior: 'instant' });
  }, []);

  const update = (patch: Partial<BookingDraft>) =>
    setDraft((current) => ({ ...current, ...patch }));

  const toggle = (panel: PanelId) => {
    const next = open === panel ? null : panel;
    setOpen(next);
    if (next) revealTrigger(next);
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <main className="bio" id="conteudo">
        <img
          className="bio__logo"
          src="/brand/logo.png"
          alt={`Logo ${studio.name}`}
          width={555}
          height={595}
          fetchPriority="high"
        />
        <p className="label label--ruled">{studio.handle}</p>
        <h1>
          Unhas com <em>desenho</em>, feitas com calma.
        </h1>
        <p className="bio__intro">Alongamento, blindagem, gel e nail art.</p>
        <ErrorBoundary
          fallback={
            <WhatsAppLink message={studio.generalMessage}>Agendar pelo WhatsApp</WhatsAppLink>
          }
        >
          <div className="bio__links">
            <WhatsAppLink message={studio.generalMessage}>Agendar pelo WhatsApp</WhatsAppLink>
            <Disclosure
              id="agendar"
              title="Escolher dia e horário"
              open={open === 'agendar'}
              onToggle={() => toggle('agendar')}
            >
              <BookingBuilder services={services} agenda={agenda} draft={draft} onChange={update} />
            </Disclosure>
            <Disclosure
              id="trabalhos"
              title="Trabalhos reais"
              open={open === 'trabalhos'}
              onToggle={() => toggle('trabalhos')}
            >
              <Gallery items={portfolio} />
            </Disclosure>
            <Disclosure
              id="procedimentos"
              title="Procedimentos"
              open={open === 'procedimentos'}
              onToggle={() => toggle('procedimentos')}
            >
              <ServiceCatalog
                services={services}
                onSelect={(serviceId) => {
                  update({ serviceId });
                  setOpen('agendar');
                  revealTrigger('agendar');
                }}
              />
            </Disclosure>
            <a
              className="action action--outline"
              href={studio.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver o Instagram
            </a>
          </div>
        </ErrorBoundary>
      </main>
    </MotionConfig>
  );
}

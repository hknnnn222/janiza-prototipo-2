import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { BookingBuilder, type BookingDraft } from './components/BookingBuilder';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceCatalog } from './components/ServiceCatalog';
import { WhatsAppLink } from './components/WhatsAppLink';
import { agendaCsvUrl } from './data/agenda';
import { portfolio } from './data/portfolio';
import { services } from './data/services';
import { studio } from './data/studio';
import { useAgenda } from './hooks/useAgenda';

const emptyDraft: BookingDraft = { serviceId: '', date: '', time: '', reference: '' };

export function App({ agendaUrl = agendaCsvUrl }: { agendaUrl?: string }) {
  const agenda = useAgenda(agendaUrl);
  const [draft, setDraft] = useState(emptyDraft);
  // As seções só existem após o primeiro render: refaz a rolagem de links como /#agendar.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.({ behavior: 'instant' });
  }, []);

  const update = (patch: Partial<BookingDraft>) =>
    setDraft((current) => ({ ...current, ...patch }));

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <ErrorBoundary
          fallback={
            <div className="section">
              <p>Algo falhou ao carregar a página.</p>
              <WhatsAppLink message={studio.generalMessage}>Agendar pelo WhatsApp</WhatsAppLink>
            </div>
          }
        >
          <Hero />
          <Gallery items={portfolio} />
          <ServiceCatalog services={services} onSelect={(serviceId) => update({ serviceId })} />
          <BookingBuilder services={services} agenda={agenda} draft={draft} onChange={update} />
        </ErrorBoundary>
      </main>
      <Footer />
    </MotionConfig>
  );
}

import { studio } from '../data/studio';
import { WhatsAppLink } from './WhatsAppLink';

export function Header() {
  return (
    <header className="header">
      <a className="header__brand" href="#inicio">
        <img src="/brand/monograma.png" alt="" width={32} height={48} />
        <span>
          {studio.shortName}
          <small>Nail Designer</small>
        </span>
      </a>
      <nav className="header__nav" aria-label="Seções">
        <a href="#trabalhos">Trabalhos</a>
        <a href="#procedimentos">Procedimentos</a>
        <a href="#agendar">Agendar</a>
      </nav>
      <WhatsAppLink message={studio.generalMessage} variant="outline">
        WhatsApp
      </WhatsAppLink>
    </header>
  );
}

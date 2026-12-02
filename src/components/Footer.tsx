import { studio } from '../data/studio';
import { WhatsAppLink } from './WhatsAppLink';

export function Footer() {
  return (
    <footer className="footer">
      <img
        src="/brand/logo.png"
        alt={`Logo ${studio.name}`}
        width={557}
        height={596}
        loading="lazy"
      />
      <div className="footer__links">
        <a href={studio.instagramProfileUrl} target="_blank" rel="noopener noreferrer">
          {studio.handle}
        </a>
        <WhatsAppLink message={studio.generalMessage} variant="text">
          Agendar pelo WhatsApp
        </WhatsAppLink>
      </div>
    </footer>
  );
}

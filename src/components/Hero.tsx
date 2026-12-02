import { studio } from '../data/studio';
import { WhatsAppLink } from './WhatsAppLink';

const steps = [
  'Escolha o procedimento',
  'Escolha um dia e horário livres',
  'Envie e aguarde a confirmação',
] as const;

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__main">
        <img
          className="hero__logo"
          src="/brand/logo.png"
          alt={`Logo ${studio.name}`}
          width={557}
          height={596}
          fetchPriority="high"
        />
        <p className="label label--ruled">{studio.handle}</p>
        <h1 id="hero-title">
          Unhas com <em>desenho</em>, feitas com calma.
        </h1>
        <p className="hero__lead">
          Alongamento, blindagem, gel e nail art. Escolha o procedimento, escolha um horário livre e
          confirme direto com a Janiza.
        </p>
        <div className="hero__actions">
          <a className="action action--solid" href="#agendar">
            Montar pré-agendamento
          </a>
          <WhatsAppLink message={studio.generalMessage} variant="text">
            Falar no WhatsApp
          </WhatsAppLink>
        </div>
      </div>
      <ol className="hero__steps" aria-label="Como agendar">
        {steps.map((step, index) => (
          <li key={step}>
            <span className="numeral">{String(index + 1).padStart(2, '0')}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

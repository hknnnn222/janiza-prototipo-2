import type { Service } from '../data/types';
import { formatPrice } from '../utils/price';
import { WhatsAppLink } from './WhatsAppLink';

interface Props {
  services: readonly Service[];
  onSelect: (serviceId: string) => void;
}

export function ServiceCatalog({ services, onSelect }: Props) {
  return (
    <section className="section" id="procedimentos" aria-labelledby="catalog-title">
      <div className="section__head">
        <p className="label label--ruled">Procedimentos</p>
        <h2 id="catalog-title">Do que ela faz</h2>
        <p>Durações são estimativas. O valor é confirmado na conversa.</p>
      </div>
      <ul className="catalog">
        {services.map((service) => (
          <li className="service" key={service.id} data-testid={service.id}>
            <div>
              <h3>{service.name}</h3>
              <p>{service.summary}</p>
              <ul className="service__includes">
                {service.includes.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
            <dl>
              <dt>Duração</dt>
              <dd>{service.durationEstimate}</dd>
              <dt>Manutenção</dt>
              <dd>{service.maintenance}</dd>
              <dt>Valor</dt>
              <dd>{formatPrice(service.priceBRL)}</dd>
            </dl>
            <div className="service__actions">
              {/* biome-ignore lint/a11y/useValidAnchor: navega até o formulário e pré-seleciona o serviço */}
              <a
                className="action action--outline"
                href="#agendar"
                onClick={() => onSelect(service.id)}
                aria-label={`Escolher data para ${service.name}`}
              >
                Escolher data
              </a>
              <WhatsAppLink
                message={service.whatsappMessage}
                variant="text"
                label={`Perguntar no WhatsApp sobre ${service.name}`}
              >
                Perguntar no WhatsApp
              </WhatsAppLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

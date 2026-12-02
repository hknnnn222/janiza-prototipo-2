import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { type PortfolioItem, TECHNIQUES, type Technique } from '../data/types';
import { InstagramEmbed } from './InstagramEmbed';
import { enterExit, settle } from './motion';
import { WhatsAppLink } from './WhatsAppLink';

type Filter = Technique | 'Todos';

export function Gallery({ items }: { items: readonly PortfolioItem[] }) {
  const [filter, setFilter] = useState<Filter>('Todos');
  const filters: Filter[] = [
    'Todos',
    ...TECHNIQUES.filter((technique) => items.some((item) => item.technique === technique)),
  ];
  const visible = items.filter((item) => filter === 'Todos' || item.technique === filter);

  return (
    <section className="section" id="trabalhos" aria-labelledby="gallery-title">
      <div className="section__head">
        <p className="label label--ruled">Portfólio</p>
        <h2 id="gallery-title">Trabalhos reais</h2>
        <p>Publicações do Instagram da Janiza. Gostou de uma? Agende a partir dela.</p>
      </div>
      <fieldset className="filters">
        <legend className="sr-only">Filtrar por técnica</legend>
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            className="filter"
            aria-pressed={option === filter}
            onClick={() => setFilter(option)}
          >
            {option}
            {option === filter && (
              <motion.span className="filter__mark" layoutId="filter-mark" transition={settle} />
            )}
          </button>
        ))}
      </fieldset>
      <p className="sr-only" role="status">
        {visible.length === 1 ? '1 trabalho exibido' : `${visible.length} trabalhos exibidos`}
      </p>
      <ul className="gallery">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.li
              key={item.id}
              className="work"
              layout="position"
              transition={settle}
              {...enterExit}
              data-testid={item.id}
            >
              <div className="work__caption">
                <h3>{item.title}</h3>
                <p>
                  {item.technique}
                  {!item.confirmed && ' (classificação provisória)'}
                </p>
                <p>Duração estimada: {item.durationEstimate}</p>
              </div>
              <InstagramEmbed item={item} />
              <div className="work__actions">
                <WhatsAppLink
                  message={item.whatsappMessage}
                  label={`Agendar a partir do ${item.title}`}
                >
                  Agendar este trabalho
                </WhatsAppLink>
                <a
                  className="action action--text"
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir post
                </a>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

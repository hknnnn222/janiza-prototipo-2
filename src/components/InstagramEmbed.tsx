import { AnimatePresence, motion } from 'motion/react';
import type { PortfolioItem } from '../data/types';
import { useInstagramEmbed } from '../hooks/useInstagramEmbed';
import { useInView } from '../hooks/useInView';
import { enterExit } from './motion';
import { EmbedSkeleton } from './Skeleton';

function Fallback({ item }: { item: PortfolioItem }) {
  return (
    <div className="fallback">
      {item.previewSrc ? (
        <img src={item.previewSrc} alt={item.title} loading="lazy" width={800} height={1000} />
      ) : (
        <p className="fallback__numeral" aria-hidden="true">
          {item.id.slice(-2)}
        </p>
      )}
      <p>A prévia do Instagram não carregou neste navegador.</p>
      <a href={item.instagramUrl} target="_blank" rel="noopener noreferrer">
        Ver o post no Instagram
      </a>
    </div>
  );
}

export function InstagramEmbed({ item }: { item: PortfolioItem }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { hostRef, status } = useInstagramEmbed(item.embedUrl, item.title, inView);

  return (
    <div className="embed" ref={ref} data-status={status} aria-busy={status === 'loading'}>
      <div className="embed__host" ref={hostRef} />
      <AnimatePresence initial={false} mode="popLayout">
        {status !== 'ready' && (
          <motion.div className="embed__cover" key={status} {...enterExit}>
            {status === 'failed' ? (
              <Fallback item={item} />
            ) : item.previewSrc ? (
              <img src={item.previewSrc} alt="" loading="lazy" width={800} height={1000} />
            ) : (
              <EmbedSkeleton />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

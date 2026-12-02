import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { settle } from './motion';

interface Props {
  id: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

/** Linha que se comporta como botão da bio e abre um painel logo abaixo. */
export function Disclosure({ id, title, open, onToggle, children }: Props) {
  const instant = useReducedMotion();
  const enter = instant ? { duration: 0 } : settle;
  const leave = instant ? { duration: 0 } : { duration: 0.18, ease: [0.4, 0, 1, 1] as const };

  return (
    <div className="row">
      <button
        type="button"
        className="row__button"
        id={`${id}-gatilho`}
        aria-expanded={open}
        aria-controls={`${id}-painel`}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span className="row__state" aria-hidden="true">
          {open ? 'Fechar' : 'Abrir'}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="row__panel"
            id={`${id}-painel`}
            role="region"
            aria-labelledby={`${id}-gatilho`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, transition: enter }}
            exit={{ height: 0, opacity: 0, transition: leave }}
          >
            <div className="row__body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

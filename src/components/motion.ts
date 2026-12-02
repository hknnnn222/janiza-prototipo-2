import type { Transition } from 'motion/react';

/* Springs sem rebote: desaceleração natural. Saídas são mais curtas e discretas que entradas. */
export const settle: Transition = { type: 'spring', duration: 0.5, bounce: 0 };
const leave: Transition = { duration: 0.18, ease: [0.4, 0, 1, 1] };

export const enterExit = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: settle },
  exit: { opacity: 0, y: -4, transition: leave },
} as const;

import type { ReactNode } from 'react';
import { studio } from '../data/studio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface Props {
  message: string;
  children: ReactNode;
  variant?: 'solid' | 'outline' | 'text';
  label?: string;
}

export function WhatsAppLink({ message, children, variant = 'solid', label }: Props) {
  return (
    <a
      className={`action action--${variant}`}
      href={buildWhatsAppUrl(studio.whatsappNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}

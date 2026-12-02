export const TECHNIQUES = [
  'Alongamento em Fibra',
  'Blindagem',
  'Esmaltação em Gel',
  'Nail Art',
] as const;

export type Technique = (typeof TECHNIQUES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  technique: Technique;
  /** false: título e técnica ainda não foram conferidos contra o post real. */
  confirmed: boolean;
  instagramUrl: string;
  embedUrl: string;
  durationEstimate: string;
  whatsappMessage: string;
  /** Foto própria em public/previews. Aparece enquanto o embed carrega ou se for bloqueado. */
  previewSrc?: string;
}

export interface Service {
  id: string;
  name: string;
  technique: Technique;
  summary: string;
  includes: readonly string[];
  durationEstimate: string;
  maintenance: string;
  /** Preencha para exibir o valor. Sem valor, o site mostra "Sob consulta". */
  priceBRL?: number;
  whatsappMessage: string;
}

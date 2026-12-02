import type { PortfolioItem, Technique } from './types';

interface PostSeed {
  code: string;
  instagramUrl: string;
  technique: Technique;
  durationEstimate: string;
  previewSrc?: string;
}

/*
 * ANTES DE PUBLICAR: abra cada post, ajuste "technique" e "durationEstimate",
 * dê um título descritivo e mude "confirmed" para true.
 */
function createItem(order: number, seed: PostSeed): PortfolioItem {
  const number = String(order).padStart(2, '0');
  const title = `Trabalho ${number}`;
  const permalink = `https://www.instagram.com/p/${seed.code}/`;
  return {
    id: `trabalho-${number}`,
    title,
    technique: seed.technique,
    confirmed: false,
    instagramUrl: seed.instagramUrl,
    embedUrl: `${permalink}embed/`,
    durationEstimate: seed.durationEstimate,
    previewSrc: seed.previewSrc,
    whatsappMessage: `Olá Janiza, vi o ${title} no seu portfólio (${permalink}) e gostaria de consultar horários disponíveis.`,
  };
}

export const portfolio: readonly PortfolioItem[] = [
  createItem(1, {
    code: 'DIU2nDmRmQt',
    instagramUrl: 'https://www.instagram.com/p/DIU2nDmRmQt/?evlk=Z2t4OWFlNHFtMjZ4',
    technique: 'Alongamento em Fibra',
    durationEstimate: '2h30 a 3h',
  }),
  createItem(2, {
    code: 'DaysvlHR2lB',
    instagramUrl: 'https://www.instagram.com/p/DaysvlHR2lB/?avpt=MWRvNXQ1ZWFhdndsZw==',
    technique: 'Blindagem',
    durationEstimate: '1h a 1h30',
  }),
  createItem(3, {
    code: 'Days5EVRSyw',
    instagramUrl: 'https://www.instagram.com/p/Days5EVRSyw/?knvt=c3Q2c2p4b254Z3Zs',
    technique: 'Esmaltação em Gel',
    durationEstimate: '1h a 1h30',
  }),
  createItem(4, {
    code: 'Dex2PFbx-3y',
    instagramUrl: 'https://www.instagram.com/p/Dex2PFbx-3y/?fqnt=czByanJ1ODBuZDlw',
    technique: 'Nail Art',
    durationEstimate: '2h a 3h',
  }),
];

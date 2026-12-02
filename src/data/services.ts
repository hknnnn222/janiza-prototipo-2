import type { Service } from './types';

/* Descrições, durações e manutenção são referências de mercado: confirme com a Janiza. */
export const services: readonly Service[] = [
  {
    id: 'alongamento-fibra',
    name: 'Alongamento em Fibra de Vidro',
    technique: 'Alongamento em Fibra',
    summary: 'Extensão com fibra e gel, para ganhar comprimento com o formato que você escolher.',
    includes: ['Preparação da unha', 'Aplicação e modelagem', 'Acabamento e finalização'],
    durationEstimate: '2h30 a 3h',
    maintenance: 'A cada 15 a 25 dias',
    whatsappMessage:
      'Olá Janiza, tenho interesse no Alongamento em Fibra de Vidro e gostaria de consultar valores e horários.',
  },
  {
    id: 'blindagem',
    name: 'Blindagem',
    technique: 'Blindagem',
    summary:
      'Camada de reforço sobre a unha natural, sem alongar, para quem quer mais resistência.',
    includes: ['Preparação da unha', 'Camada de reforço', 'Finalização'],
    durationEstimate: '1h a 1h30',
    maintenance: 'A cada 15 a 20 dias',
    whatsappMessage:
      'Olá Janiza, tenho interesse na Blindagem e gostaria de consultar valores e horários.',
  },
  {
    id: 'esmaltacao-gel',
    name: 'Esmaltação em Gel',
    technique: 'Esmaltação em Gel',
    summary: 'Cor curada em cabine, com brilho uniforme e secagem imediata.',
    includes: ['Preparação da unha', 'Aplicação da cor', 'Selagem'],
    durationEstimate: '1h a 1h30',
    maintenance: 'A cada 15 a 20 dias',
    whatsappMessage:
      'Olá Janiza, tenho interesse na Esmaltação em Gel e gostaria de consultar valores e horários.',
  },
  {
    id: 'nail-art',
    name: 'Nail Art Autoral',
    technique: 'Nail Art',
    summary: 'Desenhos e aplicações combinados com você, a partir de uma referência ou ideia.',
    includes: ['Conversa sobre a referência', 'Composição das cores', 'Aplicação do desenho'],
    durationEstimate: 'A combinar conforme o desenho',
    maintenance: 'Acompanha a base escolhida',
    whatsappMessage:
      'Olá Janiza, quero fazer uma Nail Art e gostaria de enviar uma referência e consultar horários.',
  },
];

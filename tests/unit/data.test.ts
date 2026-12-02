import { describe, expect, it } from 'vitest';
import { portfolio } from '../../src/data/portfolio';
import { services } from '../../src/data/services';
import { TECHNIQUES } from '../../src/data/types';

describe('portfolio', () => {
  it('tem os quatro posts oficiais, na ordem', () => {
    expect(portfolio.map((item) => new URL(item.instagramUrl).pathname)).toEqual([
      '/p/DIU2nDmRmQt/',
      '/p/DaysvlHR2lB/',
      '/p/Days5EVRSyw/',
      '/p/Dex2PFbx-3y/',
    ]);
  });

  it.each(portfolio)('$id tem embed, técnica e mensagem coerentes', (item) => {
    const path = new URL(item.instagramUrl).pathname;
    expect(item.embedUrl).toBe(`https://www.instagram.com${path}embed/`);
    expect(TECHNIQUES).toContain(item.technique);
    expect(item.whatsappMessage).toContain(item.title);
    expect(item.whatsappMessage).toContain(path);
    expect(item.durationEstimate).not.toBe('');
  });
});

describe('services', () => {
  it('cobre todas as técnicas com ids únicos', () => {
    expect(new Set(services.map((service) => service.id)).size).toBe(services.length);
    expect(services.map((service) => service.technique)).toEqual([...TECHNIQUES]);
  });
});

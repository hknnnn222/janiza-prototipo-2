import { describe, expect, it } from 'vitest';
import { buildBookingMessage } from '../../src/utils/booking';
import { formatDatePtBr, toDateInputValue } from '../../src/utils/date';
import { isEmbedMeasureMessage } from '../../src/utils/instagram';
import { formatPrice } from '../../src/utils/price';
import { buildWhatsAppUrl } from '../../src/utils/whatsapp';

describe('buildWhatsAppUrl', () => {
  it('codifica a mensagem inteira', () => {
    const url = buildWhatsAppUrl('5581985245403', 'Olá & até\nlogo?');
    expect(url).toBe('https://wa.me/5581985245403?text=Ol%C3%A1%20%26%20at%C3%A9%0Alogo%3F');
  });
});

describe('datas', () => {
  const today = new Date(2026, 0, 5, 23, 30);

  it('usa a data local com zeros à esquerda', () => {
    expect(toDateInputValue(today)).toBe('2026-01-05');
  });

  it('formata em português e devolve vazio para valor inválido', () => {
    expect(formatDatePtBr('2026-12-03')).toBe('quinta-feira, 03/12/2026');
    expect(formatDatePtBr('abc')).toBe('');
  });
});

describe('buildBookingMessage', () => {
  const base = { serviceName: 'Blindagem', date: '2026-12-03', time: '14:00' };
  const expected = [
    'Olá Janiza, gostaria de fazer um pré-agendamento.',
    'Procedimento: Blindagem',
    'Data: quinta-feira, 03/12/2026',
    'Horário: 14:00',
  ];

  it('omite a referência vazia', () => {
    expect(buildBookingMessage({ ...base, reference: '' })).toBe(
      [...expected, 'Pode confirmar a disponibilidade?'].join('\n'),
    );
  });

  it('inclui a referência informada', () => {
    expect(buildBookingMessage({ ...base, reference: 'francesinha' })).toBe(
      [...expected, 'Referência: francesinha', 'Pode confirmar a disponibilidade?'].join('\n'),
    );
  });
});

describe('formatPrice', () => {
  it('mostra Sob consulta sem valor e moeda com valor', () => {
    expect(formatPrice(undefined)).toBe('Sob consulta');
    expect(formatPrice(90).replace(/\s/g, ' ')).toBe('R$ 90,00');
  });
});

describe('isEmbedMeasureMessage', () => {
  it.each([
    [{ type: 'MEASURE' }, true],
    ['{"type":"MEASURE","details":{"height":600}}', true],
    [{ type: 'LOADING' }, false],
    ['não é json', false],
    ['null', false],
    [null, false],
    [42, false],
  ])('%j = %s', (data, expected) => {
    expect(isEmbedMeasureMessage(data)).toBe(expected);
  });
});

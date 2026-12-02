import { describe, expect, it } from 'vitest';
import { monthCells, parseAgenda } from '../../src/utils/agenda';

const now = new Date(2026, 10, 30, 10, 0);

describe('parseAgenda', () => {
  it('lê células separadas ou horários juntos, ordena e remove repetidos', () => {
    const csv = [
      'Data,Horários',
      '02/12/2026,14h30,09:00:00',
      '01/12/2026,"16h, 9h; 16:00"',
      '2026-12-02,11:15,,',
    ].join('\r\n');
    expect(parseAgenda(csv, now)).toEqual([
      { date: '2026-12-01', times: ['09:00', '16:00'] },
      { date: '2026-12-02', times: ['09:00', '11:15', '14:30'] },
    ]);
  });

  it('aceita colagem separada por tabulação', () => {
    expect(parseAgenda('1/12/2026\t9h | 10h', now)).toEqual([
      { date: '2026-12-01', times: ['09:00', '10:00'] },
    ]);
  });

  it('descarta passado e horários vencidos de hoje', () => {
    const csv = '29/11/2026,15h\n30/11/2026,9h,10h,10:01';
    expect(parseAgenda(csv, now)).toEqual([{ date: '2026-11-30', times: ['10:01'] }]);
  });

  it('compara com o relógio usando zeros à esquerda', () => {
    const early = new Date(2026, 10, 30, 9, 5);
    expect(parseAgenda('30/11/2026,9:04,9:06', early)[0]?.times).toEqual(['09:06']);
  });

  it.each([
    '31/11/2026,9h',
    '32/12/2026,9h',
    'segunda,9h',
    'x01/12/2026,9h',
    '01/12/2026x,9h',
    'x2026-12-01,9h',
    '2026-12-01x,9h',
    '01/12/2026,',
    '01/12/2026,24:00',
    '01/12/2026,10:60',
    '01/12/2026,10',
    '01/12/2026,x10h',
    '01/12/2026,10hx',
    '01/12/2026,folga',
    '',
  ])('ignora a linha %j', (line) => {
    expect(parseAgenda(line, now)).toEqual([]);
  });
});

describe('monthCells', () => {
  it('alinha o primeiro dia ao dia da semana', () => {
    const cells = monthCells('2026-12');
    expect(cells.slice(0, 3)).toEqual([null, null, '2026-12-01']);
    expect(cells).toHaveLength(33);
    expect(cells.at(-1)).toBe('2026-12-31');
  });
});

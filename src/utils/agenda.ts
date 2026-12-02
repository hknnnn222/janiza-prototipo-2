import { toDateInputValue } from './date';

/** Um dia liberado pela profissional. date em aaaa-mm-dd, times em hh:mm. */
export interface AgendaDay {
  date: string;
  times: string[];
}

const pad = (value: number) => String(value).padStart(2, '0');

function splitCsvLine(line: string): string[] {
  const separator = line.includes('\t') ? '\t' : ',';
  const cells: string[] = [];
  let cell = '';
  let quoted = false;
  for (const char of line) {
    if (char === '"') quoted = !quoted;
    else if (char === separator && !quoted) {
      cells.push(cell);
      cell = '';
    } else cell += char;
  }
  cells.push(cell);
  return cells;
}

/** Aceita dd/mm/aaaa (planilha em português) e aaaa-mm-dd. */
function parseDate(cell: string): string | null {
  const br = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(cell);
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cell);
  const parts = br ? [br[3], br[2], br[1]] : iso?.slice(1);
  if (!parts) return null;
  const [year, month, day] = parts.map(Number) as [number, number, number];
  const value = `${year}-${pad(month)}-${pad(day)}`;
  return toDateInputValue(new Date(year, month - 1, day)) === value ? value : null;
}

/** Aceita 9h, 9:00, 14h30 e 14:30:00. */
function parseTime(text: string): string | null {
  const match = /^(\d{1,2})(?:h(\d{2})?|:(\d{2})(?::\d{2})?)$/i.exec(text);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2] ?? match[3] ?? 0);
  return hour < 24 && minute < 60 ? `${pad(hour)}:${pad(minute)}` : null;
}

/**
 * Lê a planilha publicada: data na primeira coluna, horários nas demais
 * (um por célula ou vários na mesma). Linhas sem data válida são ignoradas.
 * Passado e horários já vencidos de hoje ficam de fora.
 */
export function parseAgenda(csv: string, now: Date): AgendaDay[] {
  const today = toDateInputValue(now);
  const clock = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const days = new Map<string, Set<string>>();

  for (const line of csv.split(/\r?\n/)) {
    const [first = '', ...rest] = splitCsvLine(line);
    const date = parseDate(first.trim());
    if (!date || date < today) continue;
    for (const piece of rest.join(' ').split(/[\s,;|]+/)) {
      const time = parseTime(piece);
      if (!time || (date === today && time <= clock)) continue;
      days.set(date, (days.get(date) ?? new Set()).add(time));
    }
  }

  return [...days]
    .map(([date, times]) => ({ date, times: [...times].sort() }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Células do mês (aaaa-mm) começando no domingo. null preenche o início da grade. */
export function monthCells(month: string): (string | null)[] {
  const [year, number] = month.split('-').map(Number) as [number, number];
  const offset = new Date(year, number - 1, 1).getDay();
  const length = new Date(year, number, 0).getDate();
  return [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length }, (_, index) => `${month}-${pad(index + 1)}`),
  ];
}

const pad = (value: number) => String(value).padStart(2, '0');

/** Data local no formato do input date. toISOString usaria UTC e erraria o dia à noite. */
export function toDateInputValue(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return toDateInputValue(date) === value ? date : null;
}

export function formatDatePtBr(value: string): string {
  const date = parseDateInput(value);
  if (!date) return '';
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

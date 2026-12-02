import { formatDatePtBr } from './date';

export interface BookingMessageInput {
  serviceName: string;
  date: string;
  time: string;
  reference?: string;
}

export function buildBookingMessage(input: BookingMessageInput): string {
  const lines = [
    'Olá Janiza, gostaria de fazer um pré-agendamento.',
    `Procedimento: ${input.serviceName}`,
    `Data: ${formatDatePtBr(input.date)}`,
    `Horário: ${input.time}`,
  ];
  if (input.reference) lines.push(`Referência: ${input.reference}`);
  lines.push('Pode confirmar a disponibilidade?');
  return lines.join('\n');
}

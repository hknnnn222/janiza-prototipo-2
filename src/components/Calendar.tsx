import { motion } from 'motion/react';
import { useState } from 'react';
import { type AgendaDay, monthCells } from '../utils/agenda';
import { formatDatePtBr } from '../utils/date';
import { enterExit } from './motion';

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function monthTitle(month: string): string {
  const [year, number] = month.split('-').map(Number) as [number, number];
  return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(
    new Date(year, number - 1, 1),
  );
}

interface Props {
  days: readonly AgendaDay[];
  selected: string;
  onSelect: (date: string) => void;
}

export function Calendar({ days, selected, onSelect }: Props) {
  const months = [...new Set(days.map((day) => day.date.slice(0, 7)))];
  const [chosen, setChosen] = useState('');
  const month = months.includes(chosen) ? chosen : (months[0] ?? '');
  const index = months.indexOf(month);
  const open = new Set(days.map((day) => day.date));

  return (
    <div className="calendar">
      <div className="calendar__head">
        <p className="calendar__month" aria-live="polite">
          {monthTitle(month)}
        </p>
        {months.length > 1 && (
          <div className="calendar__nav">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setChosen(months[index - 1] ?? month)}
            >
              Mês anterior
            </button>
            <button
              type="button"
              disabled={index === months.length - 1}
              onClick={() => setChosen(months[index + 1] ?? month)}
            >
              Próximo mês
            </button>
          </div>
        )}
      </div>
      <div className="calendar__grid" aria-hidden="true">
        {WEEKDAYS.map((weekday) => (
          <span className="calendar__weekday" key={weekday}>
            {weekday}
          </span>
        ))}
      </div>
      <motion.div className="calendar__grid" key={month} {...enterExit}>
        {monthCells(month).map((date, position) =>
          date === null ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: células vazias não têm identidade
            <span key={`vazio-${position}`} />
          ) : (
            <button
              type="button"
              className="calendar__day"
              key={date}
              disabled={!open.has(date)}
              aria-pressed={date === selected}
              aria-label={`${formatDatePtBr(date)}${open.has(date) ? '' : ', indisponível'}`}
              onClick={() => onSelect(date)}
            >
              {Number(date.slice(8))}
            </button>
          ),
        )}
      </motion.div>
    </div>
  );
}

import { AnimatePresence, motion } from 'motion/react';
import { studio } from '../data/studio';
import type { Service } from '../data/types';
import type { Agenda } from '../hooks/useAgenda';
import { buildBookingMessage } from '../utils/booking';
import { Calendar } from './Calendar';
import { enterExit, settle } from './motion';
import { WhatsAppLink } from './WhatsAppLink';

export interface BookingDraft {
  serviceId: string;
  date: string;
  time: string;
  reference: string;
}

interface Props {
  services: readonly Service[];
  agenda: Agenda;
  draft: BookingDraft;
  onChange: (patch: Partial<BookingDraft>) => void;
}

export function BookingBuilder({ services, agenda, draft, onChange }: Props) {
  const service = services.find((option) => option.id === draft.serviceId);
  // A escolha só vale se continuar liberada na agenda mais recente.
  const days = agenda.status === 'ready' ? agenda.days : [];
  const day = days.find((option) => option.date === draft.date);
  const time = day?.times.includes(draft.time) ? draft.time : '';
  const done = [Boolean(service), Boolean(day), Boolean(time)];
  const completed = done.filter(Boolean).length;

  const message =
    service && day && time
      ? buildBookingMessage({
          serviceName: service.name,
          date: day.date,
          time,
          reference: draft.reference.trim(),
        })
      : null;

  return (
    <section className="section booking" id="agendar" aria-labelledby="booking-title">
      <div className="section__head">
        <p className="label label--ruled">Agenda</p>
        <h2 id="booking-title">Pré-agendamento</h2>
        <p>
          Três escolhas e a mensagem fica pronta. O horário só é reservado quando a Janiza
          confirmar.
        </p>
      </div>
      <div className="booking__grid">
        <form className="booking__form" onSubmit={(event) => event.preventDefault()}>
          <div
            className="progress"
            role="progressbar"
            aria-label="Progresso do pré-agendamento"
            aria-valuemin={0}
            aria-valuemax={done.length}
            aria-valuenow={completed}
          >
            <motion.span
              className="progress__fill"
              initial={false}
              animate={{ scaleX: completed / done.length }}
              transition={settle}
            />
          </div>
          <p className="progress__text" role="status">
            {completed} de {done.length} etapas
          </p>

          <fieldset>
            <legend>1. Procedimento</legend>
            <div className="choices">
              {services.map((option) => (
                <label className="choice" key={option.id}>
                  <input
                    type="radio"
                    name="service"
                    checked={draft.serviceId === option.id}
                    onChange={() => onChange({ serviceId: option.id })}
                  />
                  <span>{option.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset aria-busy={agenda.status === 'loading'}>
            <legend>2. Dia</legend>
            {agenda.status === 'loading' && (
              <div className="calendar__skeleton skeleton__block" data-testid="agenda-skeleton" />
            )}
            {agenda.status !== 'loading' && days.length === 0 && (
              <div className="agenda-empty">
                <p>
                  {agenda.status === 'error'
                    ? 'Não foi possível carregar a agenda agora.'
                    : 'Não há horários liberados no momento.'}
                </p>
                <WhatsAppLink message={studio.generalMessage} variant="outline">
                  Consultar pelo WhatsApp
                </WhatsAppLink>
              </div>
            )}
            {days.length > 0 && (
              <Calendar
                days={days}
                selected={day?.date ?? ''}
                onSelect={(date) => onChange({ date, time: '' })}
              />
            )}
          </fieldset>

          <fieldset>
            <legend>3. Horário</legend>
            {day ? (
              <motion.div className="choices choices--times" key={day.date} {...enterExit}>
                {day.times.map((option) => (
                  <label className="choice" key={option}>
                    <input
                      type="radio"
                      name="time"
                      checked={time === option}
                      onChange={() => onChange({ time: option })}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </motion.div>
            ) : (
              <p className="field__help">Escolha um dia para ver os horários.</p>
            )}
          </fieldset>

          <div className="field">
            <label htmlFor="reference">Referência ou observação (opcional)</label>
            <input
              id="reference"
              type="text"
              maxLength={140}
              value={draft.reference}
              onChange={(event) => onChange({ reference: event.target.value })}
            />
          </div>
        </form>

        <div className="summary">
          <h3>Sua mensagem</h3>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={message ? 'ready' : 'empty'} {...enterExit}>
              {message ? (
                <>
                  <p className="summary__message" data-testid="booking-preview">
                    {message}
                  </p>
                  <WhatsAppLink message={message}>Enviar pelo WhatsApp</WhatsAppLink>
                </>
              ) : (
                <>
                  <p>Complete as três etapas para ver o texto que será enviado.</p>
                  <button type="button" className="action action--solid" disabled>
                    Enviar pelo WhatsApp
                  </button>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

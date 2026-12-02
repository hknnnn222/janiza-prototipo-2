import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../src/App';

const URL_AGENDA = 'https://agenda.test/pub.csv';
const csv = '03/12/2099,09:00,14:00\n05/01/2100,10:00';
const respond = (body: string, status = 200) => vi.fn(async () => new Response(body, { status }));
const refocus = () => document.dispatchEvent(new Event('visibilitychange'));
const day = (name: RegExp) => screen.findByRole('button', { name });
const open = (name: string) => userEvent.click(screen.getByRole('button', { name }));

describe('agendamento pelo calendário', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('só permite dias e horários liberados', async () => {
    vi.stubGlobal('fetch', respond(csv));
    render(<App agendaUrl={URL_AGENDA} />);
    await open('Procedimentos');
    await userEvent.click(screen.getByRole('link', { name: 'Escolher data para Blindagem' }));
    expect(await day(/04\/12\/2099, indisponível/)).toBeDisabled();
    await userEvent.click(await day(/03\/12\/2099$/));
    expect(screen.queryByRole('radio', { name: '10:00' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('radio', { name: '14:00' }));
    const link = await screen.findByRole('link', { name: 'Enviar pelo WhatsApp' });
    const text = new URL(link.getAttribute('href') ?? '').searchParams.get('text');
    expect(text).toContain('Procedimento: Blindagem');
    expect(text).toContain('Horário: 14:00');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3');
  });

  it('navega entre os meses que têm horários', async () => {
    vi.stubGlobal('fetch', respond(csv));
    render(<App agendaUrl={URL_AGENDA} />);
    await open('Escolher dia e horário');
    const next = await screen.findByRole('button', { name: 'Próximo mês' });
    expect(screen.getByRole('button', { name: 'Mês anterior' })).toBeDisabled();
    await userEvent.click(next);
    expect(await day(/05\/01\/2100$/)).toBeEnabled();
    expect(next).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
    expect(await day(/03\/12\/2099$/)).toBeEnabled();
  });

  it('descarta a escolha quando o horário sai da agenda', async () => {
    vi.stubGlobal('fetch', respond(csv));
    render(<App agendaUrl={URL_AGENDA} />);
    await open('Escolher dia e horário');
    await userEvent.click(await day(/03\/12\/2099$/));
    await userEvent.click(screen.getByRole('radio', { name: '14:00' }));
    vi.stubGlobal('fetch', respond('03/12/2099,09:00'));
    refocus();
    await waitFor(() =>
      expect(screen.queryByRole('radio', { name: '14:00' })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
  });

  it('mantém a agenda na tela se a atualização falhar', async () => {
    vi.stubGlobal('fetch', respond(csv));
    render(<App agendaUrl={URL_AGENDA} />);
    await open('Escolher dia e horário');
    await day(/03\/12\/2099$/);
    const failing = respond('', 500);
    vi.stubGlobal('fetch', failing);
    refocus();
    await waitFor(() => expect(failing).toHaveBeenCalled());
    expect(await day(/03\/12\/2099$/)).toBeEnabled();
  });

  it('mostra o esqueleto enquanto a agenda carrega', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise<Response>(() => {})),
    );
    render(<App agendaUrl={URL_AGENDA} />);
    await open('Escolher dia e horário');
    expect(screen.getByTestId('agenda-skeleton')).toBeInTheDocument();
  });

  it('avisa quando a agenda não carrega', async () => {
    vi.stubGlobal('fetch', respond('', 500));
    render(<App agendaUrl={URL_AGENDA} />);
    await open('Escolher dia e horário');
    expect(
      await screen.findByText('Não foi possível carregar a agenda agora.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Consultar pelo WhatsApp' })).toBeInTheDocument();
  });

  it('sem link configurado não inventa horários', async () => {
    const fetcher = respond(csv);
    vi.stubGlobal('fetch', fetcher);
    render(<App agendaUrl="" />);
    await open('Escolher dia e horário');
    expect(await screen.findByText('Não há horários liberados no momento.')).toBeInTheDocument();
    expect(fetcher).not.toHaveBeenCalled();
  });
});

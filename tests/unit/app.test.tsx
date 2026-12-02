import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../../src/App';
import { ErrorBoundary } from '../../src/components/ErrorBoundary';
import { portfolio } from '../../src/data/portfolio';

const item = portfolio[0];
if (!item) throw new Error('portfólio vazio');

if (!item) throw new Error('portfólio vazio');

const textOf = (link: HTMLElement) =>
  new URL(link.getAttribute('href') ?? '').searchParams.get('text');

describe('App', () => {
  it('filtra a galeria por técnica', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Blindagem' }));
    await waitFor(() => expect(screen.queryByTestId('trabalho-01')).not.toBeInTheDocument());
    expect(screen.getByTestId('trabalho-02')).toBeInTheDocument();
  });

  it('liga cada trabalho à sua mensagem', () => {
    render(<App />);
    const card = screen.getByTestId(item.id);
    const link = within(card).getByRole('link', { name: `Agendar a partir do ${item.title}` });
    expect(textOf(link)).toBe(item.whatsappMessage);
  });
});

function Broken(): never {
  throw new Error('falha');
}

describe('ErrorBoundary', () => {
  it('exibe o fallback quando um filho quebra', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ErrorBoundary fallback={<p>reserva</p>}>
        <Broken />
      </ErrorBoundary>,
    );
    expect(screen.getByText('reserva')).toBeInTheDocument();
  });
});

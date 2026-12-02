import { expect, type Page, test } from '@playwright/test';

const PHONE = '5581985245403';

/* Sem rede externa: o WhatsApp é simulado e o embed é bloqueado, como num bloqueador. */
test.beforeEach(async ({ context, page }) => {
  await page.clock.setFixedTime(new Date('2099-12-01T10:00:00-03:00'));
  await context.route('https://agenda.test/**', (route) =>
    route.fulfill({
      contentType: 'text/csv',
      headers: { 'access-control-allow-origin': '*' },
      body: 'Data,Horários\n03/12/2099,09:00,18:30\n04/12/2099,14h',
    }),
  );
  await context.route(/https:\/\/wa\.me\/.*/, (route) =>
    route.fulfill({ contentType: 'text/html', body: '<p>whatsapp</p>' }),
  );
  await context.route(/https:\/\/www\.instagram\.com\/.*/, (route) => route.abort());
});

const open = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).click();

async function openWhatsApp(page: Page, click: () => Promise<void>): Promise<URL> {
  const popup = page.waitForEvent('popup');
  await click();
  const opened = await popup;
  await opened.waitForURL(/wa\.me/);
  return new URL(opened.url());
}

test('trabalho do portfólio gera a URL contextual', async ({ page }) => {
  await page.goto('/');
  await open(page, 'Trabalhos reais');
  await page.getByRole('button', { name: 'Blindagem' }).click();
  await expect(page.getByTestId('trabalho-01')).toHaveCount(0);
  const url = await openWhatsApp(page, () =>
    page.getByRole('link', { name: 'Agendar a partir do Trabalho 02' }).click(),
  );
  expect(url.pathname).toBe(`/${PHONE}`);
  expect(url.searchParams.get('text')).toContain('Trabalho 02');
  expect(url.searchParams.get('text')).toContain('/p/DaysvlHR2lB/');
});

test('serviço, dia e horário liberados compõem o pré-agendamento', async ({ page }) => {
  await page.goto('/');
  await open(page, 'Procedimentos');
  await page.getByRole('link', { name: 'Escolher data para Esmaltação em Gel' }).click();
  await expect(page.getByRole('button', { name: 'Enviar pelo WhatsApp' })).toBeDisabled();
  await expect(page.getByRole('button', { name: /05\/12\/2099, indisponível/ })).toBeDisabled();
  await page.getByRole('button', { name: /03\/12\/2099$/ }).click();
  await page.getByText('18:30', { exact: true }).click();
  await page.getByLabel('Referência ou observação (opcional)').fill('tom terracota');
  const url = await openWhatsApp(page, () =>
    page.getByRole('link', { name: 'Enviar pelo WhatsApp' }).click(),
  );
  expect(url.pathname).toBe(`/${PHONE}`);
  expect(url.searchParams.get('text')).toBe(
    [
      'Olá Janiza, gostaria de fazer um pré-agendamento.',
      'Procedimento: Esmaltação em Gel',
      'Data: quinta-feira, 03/12/2099',
      'Horário: 18:30',
      'Referência: tom terracota',
      'Pode confirmar a disponibilidade?',
    ].join('\n'),
  );
});

test('consulta direta de serviço usa o número oficial', async ({ page }) => {
  await page.goto('/');
  await open(page, 'Procedimentos');
  const url = await openWhatsApp(page, () =>
    page.getByRole('link', { name: 'Perguntar no WhatsApp sobre Blindagem' }).click(),
  );
  expect(url.pathname).toBe(`/${PHONE}`);
  expect(url.searchParams.get('text')).toContain('Blindagem');
});

test('link direto abre na seção', async ({ page }) => {
  await page.goto('/#agendar');
  await expect(page.getByRole('progressbar')).toBeInViewport();
});

test('embed bloqueado mostra fallback e a página não rola na horizontal', async ({ page }) => {
  await page.goto('/');
  await open(page, 'Trabalhos reais');
  const card = page.getByTestId('trabalho-01');
  await card.scrollIntoViewIfNeeded();
  await expect(card.getByRole('link', { name: 'Ver o post no Instagram' })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

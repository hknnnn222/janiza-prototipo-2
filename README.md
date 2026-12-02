# Janiza Lauro Nail Designer: protótipo 3

Versão resumida no formato de link na bio: logo, botões empilhados e painéis que abrem (agenda, trabalhos, procedimentos), com a identidade da logo. Derivada do protótipo 2 (bege de mármore, marrom da marca, serifa fina e rótulos em caixa alta espaçada). Mesmo conteúdo, dados e agenda; muda só a aparência. Landing page e portfólio com agendamento pelo WhatsApp. React 19, TypeScript, Vite.

## Rodar

Requer Node 22.12 ou superior.

    npm install
    npm run dev          # desenvolvimento
    npm run verify       # tipos, lint, arquitetura, knip, restrições, testes, build, E2E
    npm run test:mutation

No primeiro uso do E2E: `npx playwright install chromium`.

## Antes de publicar

1. `src/data/portfolio.ts`: abrir cada post, corrigir técnica e duração, dar um título e mudar
   `confirmed` para `true`. Hoje os títulos são neutros e as técnicas são provisórias, porque o
   conteúdo dos posts não pôde ser visto durante a construção.
2. `src/data/services.ts`: confirmar procedimentos, etapas, durações, manutenção e,
   se quiser exibir, preencher `priceBRL`.
3. Colocar fotos próprias em `public/previews/` e preencher `previewSrc`.
4. Testar os quatro embeds em um navegador real. Eles não foram testados contra o Instagram.
5. Opcional: `VITE_SENTRY_DSN` (ver `.env.example`) e o segredo `CODECOV_TOKEN` no GitHub.

## Agenda

O calendário só libera o que está na planilha publicada. Sem o link, o site mostra que não há
horários e oferece o WhatsApp. Passo a passo em `docs/AGENDA.md`.

## Estrutura

    src/data        conteúdo tipado (não importa interface nem utilitários)
    src/utils       funções puras e integrações (não importa dados nem componentes)
    src/hooks       visibilidade e ciclo de vida do embed
    src/components  interface

As regras estão em `.dependency-cruiser.cjs`.

## Embeds

O `embed.js` oficial só é carregado quando um trabalho se aproxima da tela. Sem resposta em
9 segundos, ou se o script for bloqueado, aparece um fallback com link para o post e a falha é
enviada ao Sentry (quando há DSN). O Instagram é um serviço de terceiros: ao carregar, ele
recebe dados do visitante.

## Motion

Baseado em `github.com/kylezantos/design-motion-principles`: springs sem rebote, saídas mais
curtas que entradas, movimento só para orientar ou confirmar, e `prefers-reduced-motion` respeitado.

## Commits e CI

Conventional Commits, validados por Husky e Commitlint (o hook ativa após `git init` e
`npm install`). O fluxo em `.github/workflows/ci.yml` roda a verificação, mutação e Codecov.

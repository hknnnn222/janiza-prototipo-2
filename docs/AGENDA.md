# Agenda: como liberar os horários

## Configurar uma única vez

1. Criar uma planilha no Google Planilhas. Em Arquivo, Configurações, escolher a localidade
   Brasil.
2. Importar `docs/agenda-modelo.csv` ou escrever: data na coluna A, horários nas colunas seguintes.
3. Em Arquivo, Compartilhar, Publicar na Web: escolher a aba da agenda e o formato CSV.
4. Copiar o link gerado e colocar em `VITE_AGENDA_CSV_URL` (variável de ambiente da hospedagem)
   ou em `src/data/agenda.ts`. Publicar o site de novo, só desta vez.

A planilha publicada é pública para quem tiver o link: não escrever nomes nem telefones de clientes.

## Toda semana (pelo celular)

Abrir a planilha e preencher os dias e horários livres:

| Data       | Horários |       |       |
| ---------- | -------- | ----- | ----- |
| 01/12/2026 | 09:00    | 14:00 | 16:30 |
| 02/12/2026 | 10h      | 15h   |       |

Formatos aceitos: data `01/12/2026`; horário `9h`, `09:00` ou `14h30`.

## Quando uma cliente confirmar

Apagar o horário da planilha. O site não reserva sozinho: até ser apagado, o horário continua
aparecendo para outras clientes. O Google pode levar alguns minutos para atualizar a publicação.

Dias passados somem sozinhos do site.

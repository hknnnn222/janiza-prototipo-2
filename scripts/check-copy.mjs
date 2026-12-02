// Falha se o código ou o texto violar as restrições de design do projeto.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const rules = [
  ['travessão', /—/u],
  ['emoji ou símbolo decorativo', /[\p{Extended_Pictographic}←-⇿]/u],
  ['branco puro', /#fff(fff)?\b|:\s*white\b|rgb\(255,\s*255,\s*255\)/i],
  ['fonte proibida', /\b(Inter|Geist|Space Grotesk)\b/],
  ['ícones Lucide', /lucide/i],
  ['gradiente', /gradient\(/i],
  ['glassmorphism', /backdrop-filter/i],
  ['sombra', /box-shadow:(?!\s*none)|drop-shadow|text-shadow/i],
];

const walk = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path).flatMap((name) => walk(join(path, name)))
    : [path];

const binary = /\.(png|jpe?g|webp|woff2?|ico)$/i;

const problems = ['src', 'public', 'index.html']
  .flatMap(walk)
  .filter((file) => !binary.test(file))
  .flatMap((file) =>
    readFileSync(file, 'utf8')
      .split('\n')
      .flatMap((line, index) =>
        rules
          .filter(([, pattern]) => pattern.test(line))
          .map(([name]) => `${file}:${index + 1} ${name}`),
      ),
  );

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Restrições de design: nenhuma violação encontrada.');

/** Contrato de arquitetura: data e utils são folhas, components consome as duas. */
module.exports = {
  forbidden: [
    {
      name: 'data-isolada',
      severity: 'error',
      from: { path: '^src/data' },
      to: { path: '^src/(components|hooks|utils|App|main)' },
    },
    {
      name: 'utils-puros',
      severity: 'error',
      from: { path: '^src/utils' },
      to: { path: '^src/(components|hooks|data|App|main)' },
    },
    {
      name: 'data-sem-bibliotecas-de-ui',
      severity: 'error',
      from: { path: '^src/(data|utils)' },
      to: { path: 'node_modules/(react|react-dom|motion)/' },
    },
    {
      name: 'hooks-sem-componentes',
      severity: 'error',
      from: { path: '^src/hooks' },
      to: { path: '^src/(components|data|App)' },
    },
    { name: 'sem-ciclos', severity: 'error', from: {}, to: { circular: true } },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
};

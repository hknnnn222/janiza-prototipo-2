import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
  // Links com âncora mudam o endereço da janela de teste e vazariam para o teste seguinte.
  window.history.replaceState(null, '', '/');
});

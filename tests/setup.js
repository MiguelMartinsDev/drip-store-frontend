import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
// JSDOM não implementa rolagem; o comportamento real é exercitado no Chrome.
window.scrollTo = () => {};

afterEach(cleanup);

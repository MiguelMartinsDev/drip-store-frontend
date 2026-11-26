import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', env: { VITE_DATA_MODE: 'mock' }, setupFiles: ['./tests/setup.js'] },
});

// Vite の設定。webpack.config.js に比べてほぼ何も書かなくてよい
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 }
});

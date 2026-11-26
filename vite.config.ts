import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/germanycareerssummit-261126-W/',
  plugins: [react(), tailwindcss()],
});

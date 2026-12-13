import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  build: { inlineStylesheets: 'always' },  // CSS dans la page : marche en sous-dossier
  vite: {
    plugins: [tailwindcss()],
  },
});

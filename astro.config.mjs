// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// GitHub Pages publica el sitio en una subcarpeta con el nombre del repo.
// Al conectar el dominio propio (itargalo.com.ar): cambiar `site` y borrar `base`.
export default defineConfig({
  site: 'https://iangalog.github.io',
  base: '/itargalo-landing',
  vite: {
    plugins: [tailwindcss()]
  }
});

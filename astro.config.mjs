import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://axelsparta.netlify.app',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  },
  compressHTML: true, // conserva los espacios entre elementos inline (Astro 7 usa 'jsx' por defecto y los elimina)
  i18n: {
    defaultLocale: 'es', // idioma predeterminado
    locales: ['en', 'es'], // idiomas soportados
    routing: {
      prefixDefaultLocale: false, // colocar el prefijo del idioma para el idioma predeterminado, en caso de que sea false los archivos del idioma predeterminado estarán en la raíz
      redirectToDefaultLocale: false // redirigir a la versión con el prefijo del idioma predeterminado (no es necesario si prefijamos el idioma predeterminado)
    }
  }
});
## Proyecto
Landing de Itargalo, empresa de integración tecnológica para negocios (automatización primero; seguridad con cámaras y sensores como "Próximamente").
Stack: Astro 7 (sitio estático), Tailwind CSS 4, TypeScript. Fuente Jost servida desde el propio sitio.
Se publica en GitHub Pages con el workflow `.github/workflows/deploy.yml`, que corre con cada push a `main`: https://iangalog.github.io/itargalo-landing/

## Comandos
- npm run dev: servidor local en http://localhost:4321/itargalo-landing/. Para agentes: `npx astro dev --background`, y se maneja con `astro dev stop`, `astro dev status` y `astro dev logs`.
- npm run check: revisa tipos y errores en los archivos .astro y .ts.
- npm run build: genera el sitio en `dist/`.
- npm run preview: sirve lo que quedó en `dist/`, para ver el resultado real del build.
- No hay tests ni linter todavía.

## Definición de terminado
Una tarea no está terminada hasta correr `npm run check` y `npm run build` y mostrar los resultados.
Si no corriste alguno, decilo explícitamente. Si solo cambió documentación (.md), no hace falta.
Todo cambio visual se mira en el navegador en tamaño celular (375 px) y escritorio antes de darlo por hecho.

## Git
- Nunca commitear ni pushear directamente a main.
- Trabajar siempre en una rama. Mergear a main solo cuando Ian lo pida.
- Antes de cualquier commit, mostrar la rama actual.

## Seguridad
- No leer, modificar ni mostrar archivos .env* salvo .env.example.
- El repo es público: nada de datos de clientes, claves ni notas internas.

## Contenido y marca
- El texto aprobado vive en la nota de Obsidian `10_Projects/Itargalo - Landing - Mensaje y texto.md`. Si el texto cambia, se cambia primero ahí.
- Posicionamiento y palabras prohibidas: `.agents/product-marketing.md`.
- Nunca usar "monitoreo", "central" ni "respuesta ante eventos" (Ley 12.297 de la Provincia de Buenos Aires). Nunca "agencia".
- Sin testimonios, cifras ni precios inventados.
- Lo marcado "Próximamente" no se presenta como servicio disponible.
- Colores y tipografía: variables en `src/styles/global.css`. El acento va solo en el botón y en el ojo del logo; los resaltados de texto usan `realce`.
- El número de WhatsApp y los textos del sitio para buscadores: `src/config.ts`.
- Pendiente: imagen para compartir (`og:image`), cuando Ian tenga el isotipo y el logotipo.
- El sitio vive en una subcarpeta (`base` en `astro.config.mjs`): los enlaces internos y los archivos de `public/` se arman con `import.meta.env.BASE_URL`.

## Forma de trabajar
- Si una tarea toca más de un archivo, presentar un plan y esperar aprobación antes de editar.
- Explicar cada comando que Ian tenga que correr; no asumir que lo conoce.
- Documentación de Astro: https://docs.astro.build. Consultarla antes de tocar rutas, componentes o estilos.

## Lecciones aprendidas
Cuando Ian corrija un error, agregar la regla acá, en una línea y con fecha. Empieza vacía.

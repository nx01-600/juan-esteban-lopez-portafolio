# Portafolio · Juan Esteban López

Portafolio académico de arquitectura. Sitio estático construido con Astro, animado con
GSAP + Lenis y con una previsualización WebGL (OGL) en el índice de proyectos.

Reemplaza al sitio original de Google Sites conservando toda su información:
ficha de presentación, perfil profesional, los ocho proyectos de taller y los PDF del curso.

## Puesta en marcha

```bash
npm install       # instala dependencias
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

Requiere Node 22.12 o superior.

## Cómo está organizado

```
src/
  data/
    projects.ts     Contenido de los ocho proyectos (aquí se edita casi todo)
    site.ts         Datos personales, contacto, habilidades e idiomas
    images.ts       Registro que resuelve las imágenes por carpeta y número
  assets/img/       Imágenes originales del portafolio, por proyecto
  components/       Secciones de la portada y piezas de interfaz
  layouts/Base.astro  Cabecera, fuentes, navegación, pie y scripts
  pages/
    index.astro                  Portada
    proyectos/index.astro        Listado de proyectos
    proyectos/[slug].astro       Ficha de cada proyecto (se genera sola)
    404.astro
  scripts/
    main.ts         Orquesta scroll suave, revelados, parallax y transiciones
    webgl-hover.ts  Previsualización WebGL del índice
    cursor.ts       Cursor personalizado
    lightbox.ts     Visor de galería a pantalla completa
  styles/global.css Sistema de diseño: color, tipografía, retícula y utilidades
```

## Tareas habituales

**Cambiar un texto de un proyecto.** Todo está en `src/data/projects.ts`, un objeto por
proyecto. Los campos `description`, `theme`, `objective` y `strategies` son los que se ven
en la ficha.

**Cambiar datos de contacto.** `src/data/site.ts`, objeto `site`.

**Añadir una imagen.** Se copia en `src/assets/img/<carpeta>/<número>.jpg` y se referencia
con `pick('<carpeta>', '<número>')` dentro de `gallery` o como `cover`. Astro la optimiza y
genera los tamaños en la compilación; no hay que tocar nada más.

**Cambiar los colores o la tipografía.** Las variables están al principio de
`src/styles/global.css` (`--bone`, `--ink`, `--accent`) y las fuentes en `astro.config.mjs`.

## Publicación

`npm run build` deja el sitio completo en `dist/`. Al ser HTML estático se puede subir a
Vercel, Netlify, GitHub Pages o cualquier hosting normal sin configuración adicional.

Antes de publicar conviene ajustar `site` en `astro.config.mjs` con el dominio definitivo,
porque de ahí salen las URL canónicas.

## Notas

- Las imágenes se sirven en WebP con varios tamaños y carga diferida.
- El sitio funciona sin JavaScript: se pierden las animaciones, no el contenido.
- Respeta `prefers-reduced-motion`: con esa preferencia activada se desactivan el scroll
  suave, el preloader y la galería horizontal.
- Los PDF de cada curso siguen alojados en Google Drive y se enlazan desde la ficha
  correspondiente.

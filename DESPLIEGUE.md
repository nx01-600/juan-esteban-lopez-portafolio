# Desplegar en Vercel

Sitio estático hecho con Astro. No necesita base de datos, ni variables de entorno,
ni adaptador. El build genera HTML plano y Vercel solo sirve archivos.

**Requisito:** Node 22.12 o superior (Vercel ya usa 24 por defecto).

---

## Opción A — Desde GitHub (recomendada)

Es la mejor porque cada `git push` vuelve a desplegar solo y cada rama genera una URL
de vista previa.

1. Crear un repositorio nuevo en GitHub (privado o público, da igual).
2. Desde la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Portafolio Juan Esteban López"
   git branch -M main
   git remote add origin https://github.com/USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

3. En [vercel.com/new](https://vercel.com/new), importar ese repositorio.
4. Vercel detecta Astro solo. Confirmar que quedó así y darle *Deploy*:

   | Campo | Valor |
   |---|---|
   | Framework Preset | Astro |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |
   | Environment Variables | ninguna |

El primer build tarda alrededor de un minuto porque procesa 212 imágenes. Los siguientes
son más rápidos gracias a la caché.

---

## Opción B — Desde la terminal, sin GitHub

```bash
npm install
npm i -g vercel
vercel          # primer despliegue: crea el proyecto y da una URL de prueba
vercel --prod   # lo publica en producción
```

La CLI pregunta el *scope* (la cuenta), el nombre del proyecto y si los ajustes detectados
están bien. A todo lo demás se le puede dar Enter.

---

## El dominio se configura solo

No hay que editar nada. Durante el build, Vercel expone la variable
`VERCEL_PROJECT_PRODUCTION_URL` con el dominio de producción del proyecto, y
`astro.config.mjs` la usa para generar las URL canónicas y los metadatos de compartir.

El orden de prioridad es:

1. `SITE_URL`, si se define como variable de entorno en Vercel (útil para forzar un valor).
2. El dominio que asigne Vercel, automático.
3. `http://localhost:4321` al trabajar en local.

Si más adelante se conecta un dominio propio (por ejemplo `juanestebanlopez.com`), basta
con añadirlo en Vercel → Settings → Domains y volver a desplegar: la variable pasa a
apuntar al dominio nuevo y las URL canónicas se actualizan solas.

---

## Qué esperar

- **No consume Image Optimization de Vercel.** Las imágenes se convierten a WebP durante
  el build, en el servidor de compilación. No hay transformaciones en tiempo de ejecución
  ni cobro asociado.
- **No consume invocaciones de funciones.** Cero funciones serverless.
- `dist/` pesa unos 20 MB. El plan gratuito sobra.

---

## Si algo falla

**El build se cae en la instalación.** Comprobar que la versión de Node del proyecto en
Vercel (Settings → General → Node.js Version) sea 22 o superior.

**Salen 404 en las fichas de proyecto.** Significa que el *Output Directory* no quedó en
`dist`. Se corrige en Settings → Build and Deployment.

**Las imágenes no aparecen.** Revisar que la carpeta `src/assets/img/` haya viajado
completa; son 63 archivos repartidos en 9 subcarpetas.

---

## Para trabajar en el sitio

```bash
npm install
npm run dev       # http://localhost:4321, recarga al guardar
npm run build     # genera dist/
npm run preview   # sirve dist/ tal como quedará en producción
```

El contenido de los ocho proyectos está en `src/data/projects.ts` y los datos personales
en `src/data/site.ts`. El resto de la estructura está explicado en `README.md`.

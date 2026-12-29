# ReactMD Lab

Ejemplo modernizado de [`with-react-md-typescript`](https://github.com/igormclven/with-react-md-typescript) con **ReactMD 7**, **Next.js 16 App Router**, **React 19**, **TypeScript 7** y **Sass 1.109**. El repositorio original era el ejemplo de Vercel de 2022 (Pages Router, `react-md` 2.1.1, React 17 y TypeScript 3.9) y esta versión lo reconstruye como un laboratorio educativo en español.

## Stack

- **Next.js `16.5.3`** con App Router y Turbopack; rutas estáticas/SSG.
- **React `19.3.1`** y **React DOM `19.3.1`** (ReactMD 7 exige React ≥ 19).
- **`@react-md/core` `7.0.7`** con imports profundos y **`@react-md/material-icons` `7.0.8`** para iconos SVG locales.
- **TypeScript `7.1.2`** en modo estricto.
- **Sass `1.109.0`** (última 1.x compatible con el peer opcional de Next 16; ver [Notas técnicas](#notas-técnicas)).
- **`cnbuilder` `3.1.0`** para combinar clases.
- **Fuentes:** `Roboto_Flex` y `Source_Code_Pro` mediante `next/font/google` (se sirven como recursos locales en el build).
- **Tooling:** Vitest `5.1.2` + Testing Library + `@react-md/core/test-utils`, Playwright `1.66.1`, Oxlint `1.100.0`, Oxfmt `0.85.0`, jsdom `31.3.0`.
- **Node.js `26.15.1`** y **npm `12.2.3`** fijados en `.nvmrc`, `.node-version`, `engines` y `packageManager`.

## Rutas

| Ruta             | Contenido                                                                                                                                                                                                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`              | Hero, tarjetas de exploración, comparativa de migración de react-md 2 a ReactMD 7 y explicación del SSR con providers y CSS variables.                                                                                                                                                               |
| `/componentes`   | Galería accesible: botones y `AsyncButton`, formulario con validación, `Select`, `Autocomplete`, `Checkbox`, `Switch`, `Radio`, `Slider`, `Tabs`, `Dialog`, `DropdownMenu`, `Tooltip`, `Snackbar`, `ExpansionPanel`, `Table`, `Progress`, `Card`/`Avatar`/`Chip`/`Badge`, `Box` responsive y `Tree`. |
| `/laboratorio`   | Laboratorio de tema: modo claro/oscuro/sistema, 4 acentos, 3 escalas de radio, movimiento reducible, persistencia en `localStorage`, reset, snippet copiable e inspector de tokens `--rmd-*`.                                                                                                        |
| `/como-funciona` | Pipeline SCSS, providers, layout expandible, iconos SVG, script de arranque del tema, decisiones de compatibilidad y referencias.                                                                                                                                                                    |
| `/route-1`       | Ruta heredada del ejemplo original, conservada para mostrar la migración de `pages/route-1.tsx` a `src/app/route-1/page.tsx`.                                                                                                                                                                        |

## Scripts

```bash
npm run dev          # servidor de desarrollo con Turbopack
npm run build        # build de producción
npm run start        # servidor de producción
npm run typecheck    # next typegen + tsc --noEmit
npm run lint         # Oxlint
npm run format       # Oxfmt (escribe)
npm run format:check # Oxfmt (verifica)
npm run test         # Vitest (unitarias)
npm run test:watch   # Vitest en modo watch
npm run test:e2e     # Playwright (Chromium, Firefox y WebKit)
npm run audit        # npm audit --audit-level=moderate
npm run check        # formato + lint + tipos + unitarias + build
```

## Arquitectura

```
_everything.scss              Configuración de ReactMD con @forward
src/
  app/
    layout.tsx                RootHtml, fuentes, script de tema y providers
    layout.scss               Estilos de ReactMD + capa visual propia (.lab-*)
    page.tsx                  Inicio
    componentes/page.tsx      Galería
    laboratorio/page.tsx      Laboratorio de tema
    como-funciona/page.tsx    Documentación
    route-1/page.tsx          Ruta heredada
    error.tsx                 Límite de error cliente
    not-found.tsx             Página 404
    icon.svg                  Favicon
  rmdConfig.tsx               configureIcons (19 iconos SVG) y ssr: true
  components/
    providers/root-providers.tsx
    lab/lab-provider.tsx      ColorSchemeProvider + ThemeProvider + persistencia
    lab/                      Controles, vista previa, inspector y snippet
    layout/                   SiteLayout, MainNavigation y SiteFooter
    home/                     Hero, tarjetas, migración y SSR
    showcase/                 Secciones de la galería
    docs/how-it-works.tsx     Documentación técnica
    ui/                       CodeBlock y PageHeader
    states.tsx                Estado de carga reutilizable
  lib/lab-settings.ts         opciones, tokens, storage, snippet y script inline
```

### Estilos y temas

- `_everything.scss` usa `@forward "@react-md/core" with (...)` para configurar `$color-scheme: light`, `$disable-default-root-theme: true`, `$disable-dark-elevation: false`, primario morado (`purple-500`), secundario rosa (`pink-a-200`), `$icon-disable-font: true`, `$disable-rtl: true` y la familia tipográfica `var(--roboto, Roboto, sans-serif)`.
- El alias `everything` está definido en `tsconfig.json` (`"everything": ["./_everything.scss"]`), por lo que cualquier `.scss` puede hacer `@use "everything" as *;` (Next.js 16 resuelve el alias de TypeScript para Sass).
- `src/app/layout.scss` incluye `@include styles`, `:root { @include default-color-scheme; @include variables; @include use-light-theme; }` y `html[data-theme="dark"] { @include use-dark-theme; }`.
- El cambio de tema se aplica con atributos `data-mode`, `data-theme`, `data-accent`, `data-radius` y `data-motion` sobre `<html>` y variables CSS `--rmd-*` inline. Un script mínimo en `<head>` (`buildThemeInitScript`) lee `localStorage` y `prefers-color-scheme` antes del primer pintado para evitar FOUC sin convertir las rutas en dinámicas.
- `LabProvider` sincroniza el estado con `ColorSchemeProvider` y `ThemeProvider` de ReactMD, aplica los tokens al DOM, actualiza `<meta name="color-scheme">`, escucha cambios de `prefers-color-scheme` y persiste en la clave `with-react-md-typescript:lab-settings`. Los valores por defecto no se guardan: al restablecer se elimina la clave.

### Providers y layout

- `CoreProviders ssr` envuelve `LabProvider`, `MenuConfigurationProvider` (menús como Sheet en móvil), `TooltipHoverModeProvider` y el `Snackbar` global.
- `SiteLayout` usa `useExpandableLayout({ pathname, defaultExpanded: true })`: `LayoutAppBar` fijo, `LayoutNav` persistente en escritorio y `Sheet` temporal en móvil; `Main` contiene el contenido y el footer.
- `MainNavigation` usa `Navigation` + `useNavigationExpansion` con `next/link` y muestra el tema activo en una nota lateral.
- `RootHtml` genera `<html lang="es">` con las variables de fuente y el `<head>` del script inline.

### Iconos

`configureIcons` en `src/rmdConfig.tsx` sustituye los `FontIcon` por defecto por componentes SVG de `@react-md/material-icons` (19 iconos: `back`, `clear`, `close`, `checkbox`, `checkboxChecked`, `checkboxIndeterminate`, `dropdown`, `error`, `expander`, `forward`, `menu`, `notification`, `password`, `radio`, `radioChecked`, `remove`, `selected`, `sort` y `upload`). No se carga ninguna fuente de iconos externa.

## Migración desde el ejemplo original

| Ejemplo 2022                                                           | ReactMD Lab 2026                                                                                                               |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `pages/_app.tsx`, `pages/index.tsx`, `pages/route-1.tsx`               | `src/app/layout.tsx`, `page.tsx` y carpetas de ruta con `page.tsx`                                                             |
| `react-md` 2.1.1 con `Layout`, `Configuration` y `useLayoutNavigation` | `@react-md/core` 7.0.7 con `CoreProviders`, `useExpandableLayout`, `LayoutAppBar`, `LayoutNav`, `Main`, `Sheet` y `Navigation` |
| `Text type="headline-4"`                                               | `Typography type="headline-4"` (asignando `as="h1"` cuando corresponde)                                                        |
| `Configuration icons` con `*SVGIcon`                                   | `configureIcons` con componentes de `@react-md/material-icons/*Icon`                                                           |
| `LinkUnstyled` con `passHref` y `<a>` hijo                             | `next/link` moderno y `linkComponent: Link` en ReactMD                                                                         |
| `@import '~@react-md/theme/dist/color-palette'` y variables `$rmd-*`   | `_everything.scss` con `@use "@react-md/core/colors"` y `@forward "@react-md/core" with (...)`                                 |
| `@include rmd-theme-dark` en `@media (prefers-color-scheme: dark)`     | `use-light-theme` / `use-dark-theme` con `data-theme` y CSS variables                                                          |
| React 17, Next 12, TS 3.9, Sass 1.32, sin tests                        | React 19.3, Next 16.5, TS 7.1, Sass 1.109, Vitest + Playwright + Oxlint/Oxfmt                                                  |

## Pruebas

- **Unitarias (`npm run test`):** 38 pruebas en 7 archivos que cubren la lógica de `lab-settings` (validación, tokens, snippet, script de arranque, almacenamiento), `LabProvider` (persistencia, reset, modo sistema con `matchMedia` y tolerancia a errores de storage), el laboratorio (controles, inspector, copia con Clipboard/fallback/error), la galería (botones, validación del formulario, selección, tabs con teclado, diálogo, menú, toast, expansión y árbol), la portada, la página 404/error y la documentación.
- **E2E (`npm run test:e2e`):** 10 casos ejecutados en Chromium, Firefox y WebKit (30 ejecuciones) que cubren carga sin errores de consola, navegación entre las cinco rutas, interacciones de la galería, persistencia y reset del laboratorio, copia del snippet, ciclo de modo de color, `prefers-reduced-motion`, móvil a 375 px con Sheet, HTML SSR con clases `rmd-*` y página 404.
- El setup de tests importa `@react-md/core/test-utils/polyfills` y `@react-md/core/test-utils/vitest/setup` (que desactiva ripples y transiciones y limpia tras cada prueba) y define un `matchMedia` determinista para jsdom.

## Despliegue en Vercel

El proyecto es completamente estático/SSG y no necesita backend ni variables de entorno. Puedes importar el repositorio en Vercel o usar el botón:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/igormclven/with-react-md-typescript)

Configuración recomendada: framework **Next.js**, build `npm run build`, install `npm ci`, Node `26.x`.

## Notas técnicas

- **Sass:** Next.js 16.5.3 declara el peer opcional `sass ^1.3.0`. `sass@2.3.0` compila el proyecto, pero `npm ls` marca el peer como inválido y ReactMD emite un warning por `list.slash`. Por eso se fija **Sass 1.109.0**, la última 1.x.
- **SSR:** `CoreProviders` usa `ssr: true` para que los hooks de tamaño y medios esperen a la rehidratación. No se usa `LocalStorageColorSchemeProvider` de ReactMD porque en Node 26 provoca un `ExperimentalWarning` sobre `localStorage` durante la generación estática; `LabProvider` implementa la persistencia con manejo seguro de errores.
- **Sin `loading.tsx` global:** un `loading.tsx` en la raíz hace que Next envuelva todas las rutas estáticas en una frontera Suspense y sirva el fallback (spinner) en el HTML inicial con el contenido oculto en un fragmento transmitido. Para que el HTML estático entregue directamente el contenido de cada página se mantiene el estado de carga como componente reutilizable (`RouteLoading` en `src/components/states.tsx`), cubierto por las pruebas unitarias.
- **ReactMD v7:** los componentes de ReactMD que usan hooks ya están marcados con `"use client"` en la librería; los componentes propios que usan estado se marcan con `"use client"` y las páginas permanecen como Server Components.
- **Iconos SVG:** se importan de forma profunda (`@react-md/material-icons/HomeIcon`, etc.) para conservar el tree-shaking.
- **WebKit en local:** en algunos sistemas Linux el navegador WebKit de Playwright requiere dependencias adicionales; si el host no cumple los requisitos puede ejecutarse `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 npm run test:e2e`.

## Créditos y referencias

- [Repositorio original `with-react-md-typescript`](https://github.com/igormclven/with-react-md-typescript) y su base en [`vercel/next.js`](https://github.com/vercel/next.js/tree/canary/examples/with-react-md-typescript).
- [Documentación de ReactMD](https://react-md.dev) — instalación, layout, tema oscuro, configuración global, iconos y testing.
- [Repositorio de ReactMD](https://github.com/mlaursen/react-md) — ejemplo `examples/nextjs-ts` y guías de migración v5→v6 y v6→v7.
- [Next.js App Router](https://nextjs.org/docs/app) y [`next/font`](https://nextjs.org/docs/app/api-reference/components/font).
- [Sass](https://sass-lang.com/documentation/) — módulos `@use`/`@forward`.

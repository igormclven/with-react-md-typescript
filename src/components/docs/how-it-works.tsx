import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { Link } from "@react-md/core/link/Link";
import { Typography } from "@react-md/core/typography/Typography";

import { CodeBlock } from "@/components/ui/code-block";
import { PageHeader } from "@/components/ui/page-header";

const LAYOUT_SCSS = `@use "everything" as *;

@include styles;

:root {
  @include default-color-scheme;
  @include variables;
  @include use-light-theme;
}

html[data-theme="dark"] {
  @include use-dark-theme;
}`;

const EVERYTHING_CONFIG = `@use "@react-md/core/colors";

@forward "@react-md/core" with (
  $color-scheme: light,
  $disable-default-root-theme: true,
  $disable-dark-elevation: false,
  $primary-color: colors.$purple-500,
  $secondary-color: colors.$pink-a-200,
  $icon-disable-font: true,
  $disable-rtl: true,
  $font-family: var(--roboto, Roboto, sans-serif)
);`;

const ICONS_SNIPPET = `// src/rmdConfig.tsx
"use client";

configureIcons({
  back: <KeyboardArrowLeftIcon />,
  clear: <ClearIcon />,
  close: <CloseIcon />,
  checkbox: <CheckBoxOutlineBlankIcon />,
  checkboxChecked: <CheckBoxIcon />,
  checkboxIndeterminate: <IndeterminateCheckBoxIcon />,
  dropdown: <ArrowDropDownIcon />,
  error: <ErrorOutlineIcon />,
  expander: <KeyboardArrowDownIcon />,
  forward: <KeyboardArrowRightIcon />,
  menu: <MenuIcon />,
  notification: <NotificationsIcon />,
  password: <RemoveRedEyeIcon />,
  radio: <RadioButtonUncheckedIcon />,
  radioChecked: <RadioButtonCheckedIcon />,
  remove: <CancelIcon />,
  selected: <CheckIcon />,
  sort: <ArrowUpwardIcon />,
  upload: <FileUploadIcon />,
});`;

const PROVIDERS_SNIPPET = `// src/components/providers/root-providers.tsx
<CoreProviders ssr>
  <LabProvider>
    <MenuConfigurationProvider renderAsSheet="phone">
      <TooltipHoverModeProvider>
        {children}
        <Snackbar />
      </TooltipHoverModeProvider>
    </MenuConfigurationProvider>
  </LabProvider>
</CoreProviders>`;

const THEME_SCRIPT_SNIPPET = `// Antes del primer pintado, en <head>
root.dataset.mode = settings.mode;
root.dataset.theme = resolved; // light | dark
root.dataset.accent = settings.accent;
root.dataset.radius = settings.radius;
root.dataset.motion = settings.motion ? "on" : "off";
root.style.setProperty("--rmd-primary-color", primary);
root.style.setProperty("--rmd-secondary-color", secondary);`;

const DECISIONS = [
  {
    title: "App Router + Turbopack",
    body: "Todas las rutas viven en src/app, son estáticas/SSG y el layout persistente se renderiza una sola vez. No se necesita configuración webpack personalizada.",
  },
  {
    title: "React 19 obligatorio",
    body: "ReactMD 7 dejó de usar forwardRef y requiere React >= 19. Se instalaron React 19.3.1 y @types/react 19.3.4.",
  },
  {
    title: "Sass 1.109.0",
    body: "Next.js 16 declara el peer opcional sass ^1.3.0. Sass 2.3.0 compila, pero npm ls marca el peer como inválido y ReactMD emite un warning por list.slash.",
  },
  {
    title: "Sin extracción CSS extra",
    body: "ReactMD genera CSS estático con Sass en build time y lo combina con CSS variables en runtime; no hace falta CSS-in-JS ni un paso de extracción adicional.",
  },
  {
    title: "Iconos SVG locales",
    body: "configureIcons reemplaza los FontIcon por componentes SVG de @react-md/material-icons. No se carga la fuente Material Icons ni Material Symbols.",
  },
  {
    title: "Tema sin FOUC y sin cookies",
    body: "El script inline lee localStorage y prefers-color-scheme antes del paint. Las rutas siguen siendo estáticas y el servidor no necesita leer cookies.",
  },
  {
    title: "ssr: true",
    body: "CoreProviders usa ssr: true para que los hooks de tamaño y medios esperen la rehidratación y no produzcan diferencias entre servidor y cliente.",
  },
  {
    title: "Sin backend",
    body: "Las demos son locales: formularios validados en cliente, toasts en memoria, árbol y tabla con datos estáticos. Ideal para desplegar en Vercel como sitio estático.",
  },
] as const;

const DOCS_REFERENCES = [
  {
    href: "https://react-md.dev/getting-started/installation",
    label: "Instalación y configuración de ReactMD",
  },
  {
    href: "https://react-md.dev/getting-started/layout",
    label: "Layout expandible con useExpandableLayout",
  },
  {
    href: "https://react-md.dev/customization/dark-mode",
    label: "Modo oscuro y color schemes en ReactMD",
  },
  {
    href: "https://react-md.dev/testing/quickstart",
    label: "Testing con ReactMD y Vitest",
  },
  {
    href: "https://nextjs.org/docs/app",
    label: "Next.js App Router",
  },
  {
    href: "https://nextjs.org/docs/app/api-reference/components/font",
    label: "next/font en Next.js",
  },
] as const;

export function HowItWorks() {
  return (
    <div className="lab-page" data-testid="page-how-it-works">
      <PageHeader
        eyebrow="Documentación"
        title="Cómo funciona ReactMD Lab"
        description="Un recorrido por el pipeline de estilos, los providers, el layout expandible, los iconos SVG, el tema dinámico y las decisiones de compatibilidad del proyecto."
      />

      <section className="lab-section" aria-labelledby="flow-title">
        <div className="lab-section-heading">
          <Typography id="flow-title" as="h2" type="headline-4" margin="none">
            Pipeline de estilos
          </Typography>
          <Typography>
            Sass compila los estilos de ReactMD en build time. El tema se expone como CSS variables
            y se conmuta con atributos en <code className="lab-inline-code">html</code>, sin
            recalcular CSS.
          </Typography>
        </div>
        <div className="lab-flow">
          <div className="lab-flow-step">
            <strong>1. Configuración</strong>
            <span>Se eligen colores, tipografía y feature flags con @forward.</span>
            <code>_everything.scss</code>
          </div>
          <div className="lab-flow-step">
            <strong>2. Generación</strong>
            <span>Se emiten las clases rmd-* y las variables de todos los componentes.</span>
            <code>@include styles;</code>
          </div>
          <div className="lab-flow-step">
            <strong>3. Temas</strong>
            <span>use-light-theme y use-dark-theme se aplican según data-theme.</span>
            <code>html[data-theme=&quot;dark&quot;]</code>
          </div>
          <div className="lab-flow-step">
            <strong>4. Runtime</strong>
            <span>El laboratorio cambia acento, radio y modo con CSS variables.</span>
            <code>--rmd-primary-color</code>
          </div>
        </div>
        <div className="lab-grid-2">
          <CodeBlock title="_everything.scss" code={EVERYTHING_CONFIG} />
          <CodeBlock title="src/app/layout.scss" code={LAYOUT_SCSS} />
        </div>
      </section>

      <section className="lab-section" aria-labelledby="providers-title">
        <div className="lab-section-heading">
          <Typography id="providers-title" as="h2" type="headline-4" margin="none">
            Providers y layout expandible
          </Typography>
          <Typography>
            El árbol de providers vive en un Client Component. Las páginas permanecen como Server
            Components y el layout usa <code className="lab-inline-code">useExpandableLayout</code>{" "}
            para alternar navegación fija y <code className="lab-inline-code">Sheet</code>.
          </Typography>
        </div>
        <div className="lab-grid-2">
          <CodeBlock title="root-providers.tsx" code={PROVIDERS_SNIPPET} />
          <Card className="lab-card">
            <CardContent>
              <Typography type="headline-6" as="h3" margin="none">
                Orden de providers
              </Typography>
              <ul className="lab-doc-list">
                <li>
                  <strong>CoreProviders ssr</strong>: SsrProvider, AppSizeProvider,
                  PortalContainerProvider y UserInteractionModeProvider.
                </li>
                <li>
                  <strong>LabProvider</strong>: ColorSchemeProvider + ThemeProvider de ReactMD,
                  atributos data-* y persistencia en localStorage.
                </li>
                <li>
                  <strong>MenuConfigurationProvider</strong>: los menús se muestran como Sheet en
                  pantallas pequeñas.
                </li>
                <li>
                  <strong>TooltipHoverModeProvider</strong>: hover mode compartido entre tooltips.
                </li>
                <li>
                  <strong>Snackbar</strong>: un único punto de montaje para los toasts globales.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="lab-section" aria-labelledby="icons-title">
        <div className="lab-section-heading">
          <Typography id="icons-title" as="h2" type="headline-4" margin="none">
            Iconos SVG locales
          </Typography>
          <Typography>
            El ejemplo original ya reemplazaba los iconos de fuente por SVG. En ReactMD 7 el
            equivalente es registrar los 19 iconos requeridos con{" "}
            <code className="lab-inline-code">configureIcons</code> usando imports profundos de{" "}
            <code className="lab-inline-code">@react-md/material-icons</code>.
          </Typography>
        </div>
        <div className="lab-grid-2">
          <CodeBlock title="rmdConfig.tsx" code={ICONS_SNIPPET} />
          <Card className="lab-card">
            <CardContent>
              <Typography type="headline-6" as="h3" margin="none">
                Alternativas
              </Typography>
              <ul className="lab-doc-list">
                <li>
                  <strong>SVG local (elegido)</strong>: sin peticiones externas y con tree-shaking
                  por icono.
                </li>
                <li>
                  <strong>Material Symbols</strong>: se carga una fuente variable desde Google Fonts
                  con <code className="lab-inline-code">getMaterialSymbolsUrl</code>; menos
                  JavaScript, pero dependencia de red en runtime.
                </li>
                <li>
                  <strong>FontIcon por defecto</strong>: requeriría cargar la fuente Material Icons
                  y pierde el objetivo original del ejemplo.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="lab-section" aria-labelledby="theme-title">
        <div className="lab-section-heading">
          <Typography id="theme-title" as="h2" type="headline-4" margin="none">
            Tema dinámico y script de arranque
          </Typography>
          <Typography>
            El tema guardado se aplica en el head antes de que se pinte el body. Así se evita el
            flash de tema oscuro sin convertir las rutas en dinámicas ni leer cookies en el
            servidor.
          </Typography>
        </div>
        <div className="lab-grid-2">
          <CodeBlock title="buildThemeInitScript()" code={THEME_SCRIPT_SNIPPET} />
          <Card className="lab-card">
            <CardContent>
              <Typography type="headline-6" as="h3" margin="none">
                Claves de almacenamiento
              </Typography>
              <ul className="lab-doc-list">
                <li>
                  Clave:{" "}
                  <code className="lab-inline-code">with-react-md-typescript:lab-settings</code>
                </li>
                <li>
                  Valores: <code className="lab-inline-code">mode</code> (light/dark/system),{" "}
                  <code className="lab-inline-code">accent</code> (purple/blue/teal/orange),{" "}
                  <code className="lab-inline-code">radius</code> (compact/standard/rounded) y{" "}
                  <code className="lab-inline-code">motion</code> (boolean).
                </li>
                <li>Los valores por defecto no se guardan: al restablecer se elimina la clave.</li>
                <li>
                  El script tolera errores de <code className="lab-inline-code">localStorage</code>{" "}
                  y de <code className="lab-inline-code">matchMedia</code>.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="lab-section" aria-labelledby="decisions-title">
        <div className="lab-section-heading">
          <Typography id="decisions-title" as="h2" type="headline-4" margin="none">
            Decisiones y compatibilidad
          </Typography>
          <Typography>
            Resumen de las decisiones técnicas tomadas durante la migración desde el ejemplo de
            2022.
          </Typography>
        </div>
        <div className="lab-grid">
          {DECISIONS.map((item) => (
            <Card key={item.title} className="lab-card">
              <CardContent>
                <Typography type="headline-6" as="h3" margin="none">
                  {item.title}
                </Typography>
                <Typography type="body-2">{item.body}</Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="lab-section" aria-labelledby="references-title">
        <div className="lab-section-heading">
          <Typography id="references-title" as="h2" type="headline-4" margin="none">
            Referencias
          </Typography>
          <Typography>Fuentes oficiales usadas para la integración.</Typography>
        </div>
        <Card className="lab-card">
          <CardContent>
            <ul className="lab-doc-list">
              {DOCS_REFERENCES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} target="_blank" rel="noreferrer">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

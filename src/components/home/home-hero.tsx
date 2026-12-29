import { button } from "@react-md/core/button/styles";
import { Typography } from "@react-md/core/typography/Typography";
import Link from "next/link";

import { CodeBlock } from "@/components/ui/code-block";

const EVERYTHING_SNIPPET = `@use "@react-md/core/colors";

@forward "@react-md/core" with (
  $color-scheme: light,
  $disable-default-root-theme: true,
  $disable-dark-elevation: false,
  $primary-color: colors.$purple-500,
  $secondary-color: colors.$pink-a-200,
  $icon-disable-font: true
);`;

export function HomeHero() {
  return (
    <section className="lab-hero" aria-labelledby="home-hero-title" data-testid="home-hero">
      <div className="lab-hero-copy">
        <span className="lab-eyebrow">Next.js 16 · React 19 · ReactMD 7</span>
        <Typography
          id="home-hero-title"
          as="h1"
          type="headline-1"
          margin="none"
          className="lab-hero-title"
        >
          ReactMD <span className="lab-gradient-text">Lab</span>
        </Typography>
        <Typography className="lab-hero-lead">
          Un ejemplo completo de ReactMD 7 sobre Next.js 16 App Router: layout expandible, CSS
          variables, componentes accesibles y un laboratorio de tema en tiempo real. La base parte
          de <span className="lab-mono">with-react-md-typescript</span> y actualiza todo el stack.
        </Typography>
        <div className="lab-actions">
          <Link
            href="/componentes"
            className={`${button({ theme: "primary", themeType: "contained" })} lab-cta-link`}
          >
            Explorar componentes
          </Link>
          <Link
            href="/laboratorio"
            className={`${button({ theme: "primary", themeType: "outline" })} lab-cta-link`}
          >
            Abrir laboratorio
          </Link>
          <Link
            href="/como-funciona"
            className={`${button({ theme: "primary", themeType: "flat" })} lab-cta-link`}
          >
            Cómo funciona
          </Link>
        </div>
        <div className="lab-stats" aria-label="Datos del laboratorio">
          <div className="lab-stat">
            <span className="lab-stat-value">5</span>
            <span className="lab-stat-label">rutas</span>
          </div>
          <div className="lab-stat">
            <span className="lab-stat-value">19</span>
            <span className="lab-stat-label">iconos SVG</span>
          </div>
          <div className="lab-stat">
            <span className="lab-stat-value">4</span>
            <span className="lab-stat-label">acentos</span>
          </div>
          <div className="lab-stat">
            <span className="lab-stat-value">0</span>
            <span className="lab-stat-label">fuentes de iconos</span>
          </div>
        </div>
      </div>

      <div className="lab-hero-visual">
        <CodeBlock title="_everything.scss" code={EVERYTHING_SNIPPET} />
        <div className="lab-hero-note">
          <span className="lab-pulse-dot" aria-hidden="true" />
          <span>
            <strong>SSR activo</strong> · RootHtml + CoreProviders ssr hidratan sin errores y el
            tema se aplica antes del primer pintado.
          </span>
        </div>
      </div>
    </section>
  );
}

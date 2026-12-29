import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { Typography } from "@react-md/core/typography/Typography";

import { CodeBlock } from "@/components/ui/code-block";

const PROVIDER_SNIPPET = `// src/app/layout.tsx
<RootHtml lang="es" beforeBodyChildren={
  <head><script>{buildThemeInitScript()}</script></head>
}>
  <CoreProviders ssr>
    <LabProvider>
      <MenuConfigurationProvider renderAsSheet="phone">
        <TooltipHoverModeProvider>
          <SiteLayout>{children}</SiteLayout>
        </TooltipHoverModeProvider>
      </MenuConfigurationProvider>
    </LabProvider>
  </CoreProviders>
</RootHtml>`;

export function SsrProof() {
  return (
    <section className="lab-section" aria-labelledby="ssr-title" data-testid="ssr-proof">
      <div className="lab-section-heading">
        <span className="lab-eyebrow">Renderizado</span>
        <Typography id="ssr-title" as="h2" type="headline-4" margin="none">
          SSR, hidratación y CSS variables sin parpadeos
        </Typography>
        <Typography>
          Las páginas son Server Components estáticos. Los providers de ReactMD marcan el límite
          cliente, y un script mínimo en el head aplica el tema guardado antes del primer pintado.
        </Typography>
      </div>

      <div className="lab-grid-2">
        <Card className="lab-card">
          <CardContent>
            <Typography type="headline-6" as="h3" margin="none">
              Piezas clave
            </Typography>
            <ul className="lab-doc-list">
              <li>
                <code className="lab-inline-code">RootHtml</code> genera el documento con{" "}
                <code className="lab-inline-code">lang=&quot;es&quot;</code>, las fuentes de Next.js
                y el script inline de tema.
              </li>
              <li>
                <code className="lab-inline-code">CoreProviders ssr</code> activa el modo SSR de
                ReactMD para rehidratar sin diferencias entre servidor y cliente.
              </li>
              <li>
                <code className="lab-inline-code">LabProvider</code> sincroniza el modo
                claro/oscuro/sistema, los acentos y el radio con atributos{" "}
                <code className="lab-inline-code">data-*</code> y variables
                <code className="lab-inline-code">--rmd-*</code>.
              </li>
              <li>
                <code className="lab-inline-code">useExpandableLayout</code> alterna navegación
                persistente en escritorio y <code className="lab-inline-code">Sheet</code> temporal
                en móvil.
              </li>
              <li>
                Los estilos de ReactMD se generan con Sass en{" "}
                <code className="lab-inline-code">layout.scss</code> y se sirven como CSS optimizado
                por Turbopack.
              </li>
            </ul>
            <div className="lab-pill-row">
              <span className="lab-pill">
                <strong>HTML SSR</strong> con clases rmd-*
              </span>
              <span className="lab-pill">
                <strong>data-theme</strong> aplicado antes del paint
              </span>
              <span className="lab-pill">
                <strong>ThemeProvider</strong> con tokens actualizados
              </span>
            </div>
          </CardContent>
        </Card>

        <CodeBlock title="layout.tsx · providers" code={PROVIDER_SNIPPET} />
      </div>
    </section>
  );
}

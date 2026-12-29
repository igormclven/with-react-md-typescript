import { button } from "@react-md/core/button/styles";
import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { CardHeader } from "@react-md/core/card/CardHeader";
import { CardTitle } from "@react-md/core/card/CardTitle";
import { Typography } from "@react-md/core/typography/Typography";
import Link from "next/link";

export function RouteOnePage() {
  return (
    <div className="lab-page" data-testid="page-route-1">
      <div className="lab-route-card">
        <span className="lab-eyebrow">Ruta heredada</span>
        <Typography as="h1" type="headline-3" margin="none">
          Ruta 1
        </Typography>
        <Typography className="lab-lead">
          Esta ruta existía como <code className="lab-inline-code">pages/route-1.tsx</code> en el
          ejemplo original y se conserva ahora en el App Router como{" "}
          <code className="lab-inline-code">src/app/route-1/page.tsx</code>.
        </Typography>
      </div>

      <Card className="lab-card lab-route-card">
        <CardHeader>
          <CardTitle>De Pages Router a App Router</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="lab-demo-stack">
            <Typography>
              El layout persistente de <code className="lab-inline-code">pages/_app.tsx</code> se
              trasladó a <code className="lab-inline-code">src/app/layout.tsx</code> y{" "}
              <code className="lab-inline-code">SiteLayout</code>, mientras cada ruta vive en su
              propia carpeta con un <code className="lab-inline-code">page.tsx</code>.
            </Typography>
            <pre className="lab-code-block lab-code-block--light">
              <code>{`// pages/route-1.tsx (2022)
export default function Route1() {
  return (
    <TextContainer>
      <Text type="headline-4">Route 1</Text>
    </TextContainer>
  );
}

// src/app/route-1/page.tsx (2026)
export default function RouteOnePage() {
  return <Typography as="h1" type="headline-3">Ruta 1</Typography>;
}`}</code>
            </pre>
            <div className="lab-actions">
              <Link
                href="/componentes"
                className={`${button({ theme: "primary", themeType: "contained" })} lab-cta-link`}
              >
                Ver galería de componentes
              </Link>
              <Link
                href="/"
                className={`${button({ theme: "primary", themeType: "outline" })} lab-cta-link`}
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

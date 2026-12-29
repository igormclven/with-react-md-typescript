import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { CardFooter } from "@react-md/core/card/CardFooter";
import { CardHeader } from "@react-md/core/card/CardHeader";
import { CardSubtitle } from "@react-md/core/card/CardSubtitle";
import { CardTitle } from "@react-md/core/card/CardTitle";
import { Typography } from "@react-md/core/typography/Typography";
import CodeIcon from "@react-md/material-icons/CodeIcon";
import PaletteIcon from "@react-md/material-icons/PaletteIcon";
import TvIcon from "@react-md/material-icons/TvIcon";
import WidgetsIcon from "@react-md/material-icons/WidgetsIcon";
import Link from "next/link";

const CARDS = [
  {
    href: "/componentes",
    title: "Galería de componentes",
    subtitle: "Formularios, selección, overlays, datos y árbol",
    description:
      "Una galería accesible construida con ReactMD 7: botones, TextField, Select, Autocomplete, Tabs, Dialog, Snackbar, Tree y más.",
    Icon: WidgetsIcon,
    action: "Ver componentes",
  },
  {
    href: "/laboratorio",
    title: "Laboratorio de tema",
    subtitle: "Claro/oscuro/sistema, acentos y radio en vivo",
    description:
      "Cambia el tema y observa cómo se actualizan las CSS variables de ReactMD, el snippet de configuración y el inspector de tokens.",
    Icon: PaletteIcon,
    action: "Abrir laboratorio",
  },
  {
    href: "/como-funciona",
    title: "Cómo funciona",
    subtitle: "SCSS, providers, layout e iconos SVG",
    description:
      "Documentación del pipeline de estilos, la hidratación con ssr: true, la migración desde v2 y las decisiones técnicas del proyecto.",
    Icon: CodeIcon,
    action: "Leer la guía",
  },
  {
    href: "/route-1",
    title: "Ruta 1 heredada",
    subtitle: "pages/route-1.tsx → src/app/route-1/page.tsx",
    description:
      "La ruta original del ejemplo se conserva para mostrar cómo una página de Pages Router convive con el nuevo App Router.",
    Icon: TvIcon,
    action: "Visitar ruta",
  },
] as const;

export function ExploreCards() {
  return (
    <section className="lab-section" aria-labelledby="explore-title" data-testid="explore-section">
      <div className="lab-section-heading">
        <Typography id="explore-title" as="h2" type="headline-4" margin="none">
          Explora el laboratorio
        </Typography>
        <Typography>
          Cuatro puntos de entrada para revisar la integración de ReactMD 7 con Next.js 16.
        </Typography>
      </div>
      <div className="lab-explore-grid">
        {CARDS.map(({ href, title, subtitle, description, Icon, action }) => (
          <Card key={href} raisable className="lab-explore-card lab-card">
            <CardHeader
              beforeAddon={
                <span className="lab-explore-icon">
                  <Icon />
                </span>
              }
            >
              <CardTitle>{title}</CardTitle>
              <CardSubtitle>{subtitle}</CardSubtitle>
            </CardHeader>
            <CardContent>
              <Typography type="body-2">{description}</Typography>
            </CardContent>
            <CardFooter>
              <Link href={href} className="lab-explore-link">
                {action} <span aria-hidden="true">→</span>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}

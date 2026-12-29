import { button } from "@react-md/core/button/styles";
import { Link } from "@react-md/core/link/Link";
import { Typography } from "@react-md/core/typography/Typography";

export function RouteLoading() {
  return (
    <output className="lab-state" aria-live="polite" data-testid="route-loading">
      <span className="lab-spinner" aria-hidden="true" />
      <Typography type="headline-5" margin="none">
        Cargando…
      </Typography>
      <Typography margin="none">Preparando la siguiente vista de ReactMD Lab.</Typography>
    </output>
  );
}

export function NotFoundContent() {
  return (
    <div className="lab-state" data-testid="not-found">
      <span className="lab-eyebrow">Error 404</span>
      <Typography type="headline-3" as="h1" margin="none">
        Página no encontrada
      </Typography>
      <Typography margin="none">
        La ruta solicitada no existe en este laboratorio. Puedes volver al inicio o explorar la
        galería de componentes.
      </Typography>
      <div className="lab-actions" style={{ justifyContent: "center" }}>
        <Link href="/" className={button({ theme: "primary", themeType: "contained" })}>
          Volver al inicio
        </Link>
        <Link href="/componentes" className={button({ theme: "primary", themeType: "outline" })}>
          Ver componentes
        </Link>
      </div>
    </div>
  );
}

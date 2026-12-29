"use client";

import { Button } from "@react-md/core/button/Button";
import { Link } from "@react-md/core/link/Link";
import { Typography } from "@react-md/core/typography/Typography";
import { type ReactElement } from "react";

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RouteError({ error, reset }: RouteErrorProps): ReactElement {
  return (
    <div className="lab-state" data-testid="route-error">
      <span className="lab-eyebrow">Algo no salió como esperaba</span>
      <Typography type="headline-3" as="h1" margin="none">
        No se pudo cargar esta vista
      </Typography>
      <Typography margin="none">
        Ocurrió un error al renderizar la página. Puedes intentar de nuevo o volver al inicio del
        laboratorio.
      </Typography>
      {error.digest ? (
        <Typography type="caption" as="span" margin="none" className="lab-mono">
          Referencia: {error.digest}
        </Typography>
      ) : null}
      <div className="lab-actions" style={{ justifyContent: "center" }}>
        <Button theme="primary" themeType="contained" onClick={reset}>
          Reintentar
        </Button>
        <Link href="/">Volver al inicio</Link>
      </div>
    </div>
  );
}

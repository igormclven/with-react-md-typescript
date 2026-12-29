"use client";

import { AsyncButton } from "@react-md/core/button/AsyncButton";
import { Button } from "@react-md/core/button/Button";
import { Typography } from "@react-md/core/typography/Typography";
import { wait } from "@react-md/core/utils/wait";
import AddIcon from "@react-md/material-icons/AddIcon";
import DeleteIcon from "@react-md/material-icons/DeleteIcon";
import SaveIcon from "@react-md/material-icons/SaveIcon";
import SendIcon from "@react-md/material-icons/SendIcon";
import { useState } from "react";

import { DemoCard } from "./demo-card";

export function ButtonShowcase() {
  const [clicks, setClicks] = useState(0);
  const [asyncDone, setAsyncDone] = useState(false);

  return (
    <DemoCard
      id="botones"
      title="Botones"
      subtitle="Variantes de tema, jerarquía Material, iconos y estado asíncrono."
    >
      <div className="lab-demo-block">
        <h3>Jerarquía y temas</h3>
        <div className="lab-demo-row">
          <Button
            theme="primary"
            themeType="contained"
            onClick={() => setClicks((value) => value + 1)}
          >
            <AddIcon /> Contar clic
          </Button>
          <Button theme="primary" themeType="outline">
            <SendIcon /> Primario outline
          </Button>
          <Button theme="secondary" themeType="contained">
            Secundario
          </Button>
          <Button theme="primary" themeType="flat">
            Texto
          </Button>
          <Button theme="error" themeType="outline">
            <DeleteIcon /> Eliminar
          </Button>
          <Button theme="success" themeType="contained">
            <SaveIcon /> Guardar
          </Button>
          <Button disabled>Deshabilitado</Button>
        </div>
        <Typography type="body-2" data-testid="button-counter" aria-live="polite">
          Clics registrados: <strong>{clicks}</strong>
        </Typography>
      </div>

      <div className="lab-demo-block">
        <h3>AsyncButton</h3>
        <p>
          El botón muestra un indicador de progreso mientras la promesa de{" "}
          <code className="lab-inline-code">onClick</code> sigue pendiente.
        </p>
        <div className="lab-demo-row">
          <AsyncButton
            theme="primary"
            themeType="contained"
            loadingType="circular-before"
            progressAriaLabel="Simulando envío"
            onClick={async () => {
              await wait(250);
              setAsyncDone(true);
            }}
          >
            Simular envío
          </AsyncButton>
          <Typography type="body-2" data-testid="async-status" aria-live="polite">
            {asyncDone ? "Envío completado" : "Listo para probar"}
          </Typography>
        </div>
      </div>
    </DemoCard>
  );
}

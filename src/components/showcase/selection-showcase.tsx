"use client";

import { Checkbox } from "@react-md/core/form/Checkbox";
import { Fieldset } from "@react-md/core/form/Fieldset";
import { Legend } from "@react-md/core/form/Legend";
import { Radio } from "@react-md/core/form/Radio";
import { Slider } from "@react-md/core/form/Slider";
import { Switch } from "@react-md/core/form/Switch";
import { useRadioGroup } from "@react-md/core/form/useRadioGroup";
import { useSlider } from "@react-md/core/form/useSlider";
import { Typography } from "@react-md/core/typography/Typography";
import { useState } from "react";

import { DemoCard } from "./demo-card";

type Experience = "basico" | "equilibrado" | "avanzado";

export function SelectionShowcase() {
  const [newsletter, setNewsletter] = useState(true);
  const [compact, setCompact] = useState(false);
  const [digest, setDigest] = useState(false);
  const { getRadioProps, value } = useRadioGroup<Experience>({
    name: "experience-level",
    defaultValue: "equilibrado",
  });
  const slider = useSlider({
    min: 0,
    max: 100,
    step: 10,
    defaultValue: 60,
  });

  return (
    <DemoCard
      id="seleccion"
      title="Selección y controles"
      subtitle="Checkbox, Switch, Radio y Slider con estado controlado y accesible."
    >
      <div className="lab-demo-block">
        <h3>Checkbox y Switch</h3>
        <div className="lab-demo-row">
          <Checkbox
            label="Recibir novedades"
            checked={newsletter}
            onChange={(event) => setNewsletter(event.currentTarget.checked)}
          />
          <Checkbox
            label="Resumen semanal (indeterminado)"
            indeterminate
            checked={digest}
            onChange={(event) => setDigest(event.currentTarget.checked)}
          />
          <Switch
            label="Modo compacto"
            checked={compact}
            onChange={(event) => setCompact(event.currentTarget.checked)}
          />
        </div>
        <Typography
          type="body-2"
          className="lab-muted"
          data-testid="toggle-status"
          aria-live="polite"
        >
          Novedades: <strong>{newsletter ? "sí" : "no"}</strong> · Modo compacto:{" "}
          <strong>{compact ? "activado" : "desactivado"}</strong>
        </Typography>
      </div>

      <div className="lab-demo-block">
        <Fieldset className="lab-fieldset-reset">
          <Legend>
            <Typography type="subtitle-2" as="span" margin="none">
              Nivel de experiencia
            </Typography>
          </Legend>
          <div className="lab-radio-grid">
            <Radio {...getRadioProps("basico")} label="Básico" />
            <Radio {...getRadioProps("equilibrado")} label="Equilibrado" />
            <Radio {...getRadioProps("avanzado")} label="Avanzado" />
          </div>
        </Fieldset>
        <Typography
          type="body-2"
          className="lab-muted"
          data-testid="radio-value"
          aria-live="polite"
        >
          Nivel seleccionado: <strong>{value}</strong>
        </Typography>
      </div>

      <div className="lab-demo-block">
        <Fieldset className="lab-fieldset-reset">
          <Legend>
            <Typography type="subtitle-2" as="span" margin="none">
              Nivel de detalle del laboratorio
            </Typography>
          </Legend>
          <Slider {...slider} aria-label="Nivel de detalle" />
        </Fieldset>
        <Typography
          type="body-2"
          className="lab-muted"
          data-testid="slider-value"
          aria-live="polite"
        >
          Valor del slider: <strong>{slider.value}</strong>
        </Typography>
      </div>
    </DemoCard>
  );
}

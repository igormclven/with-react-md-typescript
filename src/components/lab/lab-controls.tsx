"use client";

import { Button } from "@react-md/core/button/Button";
import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { CardHeader } from "@react-md/core/card/CardHeader";
import { CardSubtitle } from "@react-md/core/card/CardSubtitle";
import { CardTitle } from "@react-md/core/card/CardTitle";
import { Switch } from "@react-md/core/form/Switch";
import { SegmentedButton } from "@react-md/core/segmented-button/SegmentedButton";
import { SegmentedButtonContainer } from "@react-md/core/segmented-button/SegmentedButtonContainer";
import { Typography } from "@react-md/core/typography/Typography";
import RefreshIcon from "@react-md/material-icons/RefreshIcon";
import { type ReactElement } from "react";

import { useLabSettings } from "@/components/lab/lab-provider";
import {
  ACCENT_OPTIONS,
  MODE_OPTIONS,
  RADIUS_OPTIONS,
  findAccentOption,
  findModeOption,
  findRadiusOption,
} from "@/lib/lab-settings";

export function LabControls(): ReactElement {
  const { settings, resolvedMode, updateSettings, resetSettings } = useLabSettings();
  const accent = findAccentOption(settings.accent);
  const mode = findModeOption(settings.mode);
  const radius = findRadiusOption(settings.radius);

  return (
    <Card className="lab-card">
      <CardHeader>
        <CardTitle>Controles del tema</CardTitle>
        <CardSubtitle>
          Los cambios se aplican al instante y se guardan en este navegador.
        </CardSubtitle>
      </CardHeader>
      <CardContent>
        <div className="lab-controls">
          <fieldset className="lab-fieldset-reset lab-control-group">
            <legend className="lab-control-label">
              <span>Modo de color</span>
              <span>
                {mode.label} · {resolvedMode === "dark" ? "oscuro" : "claro"}
              </span>
            </legend>
            <p className="lab-control-help">{mode.description}</p>
            <SegmentedButtonContainer className="lab-segmented-wrap" aria-label="Modo de color">
              {MODE_OPTIONS.map((option) => (
                <SegmentedButton
                  key={option.value}
                  selected={settings.mode === option.value}
                  onClick={() => updateSettings({ mode: option.value })}
                  data-testid={`mode-${option.value}`}
                >
                  {option.label}
                </SegmentedButton>
              ))}
            </SegmentedButtonContainer>
          </fieldset>

          <fieldset className="lab-fieldset-reset lab-control-group">
            <legend className="lab-control-label">
              <span>Acento</span>
              <span>{accent.label}</span>
            </legend>
            <p className="lab-control-help">{accent.description}</p>
            <SegmentedButtonContainer className="lab-segmented-wrap" aria-label="Acento de color">
              {ACCENT_OPTIONS.map((option) => (
                <SegmentedButton
                  key={option.value}
                  selected={settings.accent === option.value}
                  onClick={() => updateSettings({ accent: option.value })}
                  data-testid={`accent-${option.value}`}
                  leftAddon={
                    <span
                      className="lab-swatch"
                      style={{ backgroundColor: option.primary }}
                      aria-hidden="true"
                    />
                  }
                >
                  {option.label}
                </SegmentedButton>
              ))}
            </SegmentedButtonContainer>
          </fieldset>

          <fieldset className="lab-fieldset-reset lab-control-group">
            <legend className="lab-control-label">
              <span>Radio de borde</span>
              <span>{radius.label}</span>
            </legend>
            <p className="lab-control-help">{radius.description}</p>
            <SegmentedButtonContainer className="lab-segmented-wrap" aria-label="Radio de borde">
              {RADIUS_OPTIONS.map((option) => (
                <SegmentedButton
                  key={option.value}
                  selected={settings.radius === option.value}
                  onClick={() => updateSettings({ radius: option.value })}
                  data-testid={`radius-${option.value}`}
                >
                  {option.label}
                </SegmentedButton>
              ))}
            </SegmentedButtonContainer>
          </fieldset>

          <div className="lab-control-group">
            <Typography type="subtitle-2" margin="none">
              Movimiento
            </Typography>
            <div className="lab-switch-row">
              <Switch
                label="Permitir animaciones y transiciones"
                checked={settings.motion}
                onChange={(event) => updateSettings({ motion: event.currentTarget.checked })}
              />
            </div>
            <p className="lab-control-help">
              Al desactivarlo se acortan las transiciones y animaciones de ReactMD y de la interfaz.
            </p>
          </div>

          <div className="lab-actions">
            <Button
              type="button"
              theme="primary"
              themeType="outline"
              onClick={resetSettings}
              data-testid="reset-settings"
            >
              <RefreshIcon /> Restablecer tema
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

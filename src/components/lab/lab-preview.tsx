"use client";

import { Badge } from "@react-md/core/badge/Badge";
import { Button } from "@react-md/core/button/Button";
import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { CardHeader } from "@react-md/core/card/CardHeader";
import { CardSubtitle } from "@react-md/core/card/CardSubtitle";
import { CardTitle } from "@react-md/core/card/CardTitle";
import { Chip } from "@react-md/core/chip/Chip";
import { TextField } from "@react-md/core/form/TextField";
import { Typography } from "@react-md/core/typography/Typography";
import ContentCopyIcon from "@react-md/material-icons/ContentCopyIcon";
import { type ReactElement, useState } from "react";

import { useLabSettings } from "@/components/lab/lab-provider";
import {
  findAccentOption,
  findModeOption,
  findRadiusOption,
  getLabSnippet,
  getTokenRows,
} from "@/lib/lab-settings";

type CopyStatus = "idle" | "copied" | "error";

function fallbackCopy(text: string): boolean {
  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    return false;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.append(textarea);
  textarea.select();
  let succeeded = false;
  try {
    succeeded = document.execCommand("copy");
  } catch {
    succeeded = false;
  }
  textarea.remove();
  return succeeded;
}

function isColorToken(value: string): boolean {
  return /^#[0-9a-f]{3,8}$/i.test(value);
}

export function LabPreview(): ReactElement {
  const { settings, resolvedMode } = useLabSettings();
  const accent = findAccentOption(settings.accent);
  const mode = findModeOption(settings.mode);
  const radius = findRadiusOption(settings.radius);
  const snippet = getLabSnippet(settings, resolvedMode);
  const tokenRows = getTokenRows(settings, resolvedMode);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(snippet);
        setCopyStatus("copied");
        return;
      }
      setCopyStatus(fallbackCopy(snippet) ? "copied" : "error");
    } catch {
      setCopyStatus(fallbackCopy(snippet) ? "copied" : "error");
    }
  };

  return (
    <div className="lab-preview-column">
      <Card className="lab-preview-card" data-testid="playground-preview">
        <CardContent>
          <div className="lab-preview-inner">
            <div className="lab-preview-banner">
              <div>
                <h2>Vista previa en tiempo real</h2>
                <p>Los tokens de ReactMD cambian sin recargar la página.</p>
              </div>
              <div className="lab-preview-meta">
                <span className="lab-preview-chip" data-testid="preview-mode">
                  Modo: {mode.label} ({resolvedMode === "dark" ? "oscuro" : "claro"})
                </span>
                <span className="lab-preview-chip" data-testid="preview-accent">
                  Acento: {accent.label}
                </span>
                <span className="lab-preview-chip" data-testid="preview-radius">
                  Radio: {radius.label}
                </span>
                <span className="lab-preview-chip" data-testid="preview-motion">
                  Movimiento: {settings.motion ? "activado" : "reducido"}
                </span>
              </div>
            </div>

            <div className="lab-preview-samples">
              <div className="lab-preview-tile">
                <Typography type="subtitle-2" margin="none">
                  Acciones
                </Typography>
                <div className="lab-demo-row">
                  <Button theme="primary" themeType="contained">
                    Acción primaria
                  </Button>
                  <Button theme="primary" themeType="outline">
                    Secundaria
                  </Button>
                </div>
                <div className="lab-pill-row">
                  <Chip noninteractive theme="outline">
                    <Badge theme="primary" style={{ position: "static" }}>
                      7
                    </Badge>{" "}
                    ReactMD
                  </Chip>
                  <Chip noninteractive theme="outline">
                    <Badge theme="secondary" style={{ position: "static" }}>
                      16
                    </Badge>{" "}
                    Next.js
                  </Chip>
                </div>
              </div>

              <div className="lab-preview-tile">
                <Typography type="subtitle-2" margin="none">
                  Formularios
                </Typography>
                <TextField label="Campo de ejemplo" defaultValue="ReactMD 7" />
                <Typography type="body-2" className="lab-muted" margin="none">
                  Radio grande: <strong>{radius.values.lg}</strong>
                </Typography>
              </div>

              <div className="lab-preview-tile">
                <Typography type="subtitle-2" margin="none">
                  Superficies y color
                </Typography>
                <div className="lab-demo-row">
                  <span
                    className="lab-token-swatch"
                    style={{ backgroundColor: accent.primary }}
                    aria-hidden="true"
                  />
                  <Typography type="caption" as="span" className="lab-mono" margin="none">
                    {accent.primary}
                  </Typography>
                  <span
                    className="lab-token-swatch"
                    style={{ backgroundColor: accent.secondary }}
                    aria-hidden="true"
                  />
                  <Typography type="caption" as="span" className="lab-mono" margin="none">
                    {accent.secondary}
                  </Typography>
                </div>
                <Typography type="body-2" className="lab-muted" margin="none">
                  El contraste de texto se calcula automáticamente con{" "}
                  <code className="lab-inline-code">contrastColor</code>.
                </Typography>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lab-card">
        <CardHeader>
          <CardTitle>Inspector de tokens</CardTitle>
          <CardSubtitle>Variables CSS activas en el elemento raíz.</CardSubtitle>
        </CardHeader>
        <CardContent>
          <ul className="lab-token-list" aria-label="Tokens CSS activos">
            {tokenRows.map((token) => (
              <li className="lab-token-row" key={token.name}>
                <div className="lab-token-name">
                  <code>{token.name}</code>
                  <span>{token.description}</span>
                </div>
                <span
                  className="lab-token-value"
                  data-testid={`token-${token.name.replace(/^--rmd-/, "")}`}
                >
                  {isColorToken(token.value) ? (
                    <span
                      className="lab-token-swatch"
                      style={{ backgroundColor: token.value }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {token.value}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="lab-card lab-snippet">
        <CardHeader>
          <CardTitle>Snippet de configuración</CardTitle>
          <CardSubtitle>SCSS base y variables CSS del tema seleccionado.</CardSubtitle>
        </CardHeader>
        <CardContent>
          <div className="lab-demo-stack">
            <div className="lab-code-card">
              <div className="lab-code-header">
                <span className="lab-code-dots" aria-hidden="true">
                  <span className="lab-code-dot" />
                  <span className="lab-code-dot" />
                  <span className="lab-code-dot" />
                </span>
                <span>tema-actual.scss</span>
              </div>
              <pre className="lab-code-block" data-testid="lab-snippet">
                <code>{snippet}</code>
              </pre>
            </div>
            <div className="lab-actions">
              <Button
                type="button"
                theme="primary"
                themeType="outline"
                onClick={handleCopy}
                data-testid="copy-snippet"
              >
                <ContentCopyIcon /> {copyStatus === "copied" ? "Copiado" : "Copiar snippet"}
              </Button>
              <span className="lab-copy-status" data-testid="copy-status" aria-live="polite">
                {copyStatus === "copied"
                  ? "Snippet copiado al portapapeles."
                  : copyStatus === "error"
                    ? "No se pudo copiar automáticamente; selecciona el texto del snippet."
                    : "Incluye la configuración SCSS y las variables activas."}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

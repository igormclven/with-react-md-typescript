import { contrastColor } from "@react-md/core/theme/utils";

export type ModeName = "light" | "dark" | "system";
export type ResolvedMode = "light" | "dark";
export type AccentName = "purple" | "blue" | "teal" | "orange";
export type RadiusName = "compact" | "standard" | "rounded";

export interface LabSettings {
  mode: ModeName;
  accent: AccentName;
  radius: RadiusName;
  motion: boolean;
}

export interface LabOption<T extends string> {
  value: T;
  label: string;
  description: string;
}

export interface AccentOption extends LabOption<AccentName> {
  primary: string;
  secondary: string;
}

export interface RadiusOption extends LabOption<RadiusName> {
  values: {
    none: string;
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
}

export interface AccentTokens {
  primaryColor: string;
  onPrimaryColor: string;
  secondaryColor: string;
  onSecondaryColor: string;
}

export interface TokenRow {
  name: string;
  value: string;
  description: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const LAB_STORAGE_KEY = "with-react-md-typescript:lab-settings";

export const MODE_OPTIONS: readonly LabOption<ModeName>[] = [
  {
    value: "light",
    label: "Claro",
    description: "Superficies claras con texto oscuro.",
  },
  {
    value: "dark",
    label: "Oscuro",
    description: "Superficies oscuras con elevación Material.",
  },
  {
    value: "system",
    label: "Sistema",
    description: "Sigue la preferencia de color del sistema operativo.",
  },
];

export const ACCENT_OPTIONS: readonly AccentOption[] = [
  {
    value: "purple",
    label: "Morado",
    description: "Identidad original: purple-500 con acento pink-a-200.",
    primary: "#9c27b0",
    secondary: "#ff4081",
  },
  {
    value: "blue",
    label: "Azul",
    description: "Azul Material con acento naranja.",
    primary: "#1565c0",
    secondary: "#ff9100",
  },
  {
    value: "teal",
    label: "Teal",
    description: "Verde azulado con acento ámbar.",
    primary: "#00796b",
    secondary: "#ffb300",
  },
  {
    value: "orange",
    label: "Naranja",
    description: "Naranja profundo con acento índigo.",
    primary: "#e65100",
    secondary: "#5c6bc0",
  },
];

export const RADIUS_OPTIONS: readonly RadiusOption[] = [
  {
    value: "compact",
    label: "Compacto",
    description: "Bordes más rectos y densos.",
    values: {
      none: "0rem",
      xs: "0.125rem",
      sm: "0.25rem",
      md: "0.375rem",
      lg: "0.5rem",
      xl: "0.75rem",
      full: "50%",
    },
  },
  {
    value: "standard",
    label: "Estándar",
    description: "Escala por defecto de ReactMD.",
    values: {
      none: "0rem",
      xs: "0.25rem",
      sm: "0.5rem",
      md: "0.75rem",
      lg: "1rem",
      xl: "1.75rem",
      full: "50%",
    },
  },
  {
    value: "rounded",
    label: "Redondeado",
    description: "Bordes suaves y pronunciados.",
    values: {
      none: "0rem",
      xs: "0.5rem",
      sm: "0.875rem",
      md: "1.25rem",
      lg: "1.75rem",
      xl: "2.5rem",
      full: "50%",
    },
  },
];

export const DEFAULT_LAB_SETTINGS: LabSettings = {
  mode: "system",
  accent: "purple",
  radius: "standard",
  motion: true,
};

const MODE_VALUES = MODE_OPTIONS.map((option) => option.value);
const ACCENT_VALUES = ACCENT_OPTIONS.map((option) => option.value);
const RADIUS_VALUES = RADIUS_OPTIONS.map((option) => option.value);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isModeName(value: unknown): value is ModeName {
  return typeof value === "string" && MODE_VALUES.includes(value as ModeName);
}

export function isAccentName(value: unknown): value is AccentName {
  return typeof value === "string" && ACCENT_VALUES.includes(value as AccentName);
}

export function isRadiusName(value: unknown): value is RadiusName {
  return typeof value === "string" && RADIUS_VALUES.includes(value as RadiusName);
}

export function findModeOption(mode: ModeName): LabOption<ModeName> {
  return MODE_OPTIONS.find((option) => option.value === mode) ?? MODE_OPTIONS[0];
}

export function findAccentOption(accent: AccentName): AccentOption {
  return ACCENT_OPTIONS.find((option) => option.value === accent) ?? ACCENT_OPTIONS[0];
}

export function findRadiusOption(radius: RadiusName): RadiusOption {
  return RADIUS_OPTIONS.find((option) => option.value === radius) ?? RADIUS_OPTIONS[1];
}

export function getAccentTokens(accent: AccentName): AccentTokens {
  const option = findAccentOption(accent);
  return {
    primaryColor: option.primary,
    onPrimaryColor: contrastColor(option.primary),
    secondaryColor: option.secondary,
    onSecondaryColor: contrastColor(option.secondary),
  };
}

export function getAccentCssVariables(accent: AccentName): Record<string, string> {
  const tokens = getAccentTokens(accent);
  return {
    "--rmd-primary-color": tokens.primaryColor,
    "--rmd-on-primary-color": tokens.onPrimaryColor,
    "--rmd-secondary-color": tokens.secondaryColor,
    "--rmd-on-secondary-color": tokens.onSecondaryColor,
  };
}

export function getRadiusCssVariables(radius: RadiusName): Record<string, string> {
  const option = findRadiusOption(radius);
  const variables: Record<string, string> = {};
  for (const [name, value] of Object.entries(option.values)) {
    variables[`--rmd-border-radius-${name}`] = value;
  }
  return variables;
}

export function buildThemeCssVariables(settings: LabSettings): Record<string, string> {
  return {
    ...getAccentCssVariables(settings.accent),
    ...getRadiusCssVariables(settings.radius),
  };
}

export function resolveMode(mode: ModeName, prefersDark: boolean): ResolvedMode {
  if (mode === "dark") return "dark";
  if (mode === "light") return "light";
  return prefersDark ? "dark" : "light";
}

export function mergeLabSettings(current: LabSettings, patch: Partial<LabSettings>): LabSettings {
  return {
    mode: patch.mode !== undefined && isModeName(patch.mode) ? patch.mode : current.mode,
    accent:
      patch.accent !== undefined && isAccentName(patch.accent) ? patch.accent : current.accent,
    radius:
      patch.radius !== undefined && isRadiusName(patch.radius) ? patch.radius : current.radius,
    motion: typeof patch.motion === "boolean" ? patch.motion : current.motion,
  };
}

export function parseLabSettings(value: unknown): LabSettings | null {
  if (!isRecord(value)) return null;
  return {
    mode: isModeName(value.mode) ? value.mode : DEFAULT_LAB_SETTINGS.mode,
    accent: isAccentName(value.accent) ? value.accent : DEFAULT_LAB_SETTINGS.accent,
    radius: isRadiusName(value.radius) ? value.radius : DEFAULT_LAB_SETTINGS.radius,
    motion: typeof value.motion === "boolean" ? value.motion : DEFAULT_LAB_SETTINGS.motion,
  };
}

export function settingsEqual(a: LabSettings, b: LabSettings): boolean {
  return (
    a.mode === b.mode && a.accent === b.accent && a.radius === b.radius && a.motion === b.motion
  );
}

export function isDefaultSettings(settings: LabSettings): boolean {
  return settingsEqual(settings, DEFAULT_LAB_SETTINGS);
}

export function loadStoredSettings(storage: StorageLike | null | undefined): LabSettings | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(LAB_STORAGE_KEY);
    if (!raw) return null;
    return parseLabSettings(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveStoredSettings(
  storage: StorageLike | null | undefined,
  settings: LabSettings,
): void {
  if (!storage) return;
  try {
    storage.setItem(LAB_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // El almacenamiento puede estar bloqueado o lleno; el laboratorio sigue funcionando.
  }
}

export function clearStoredSettings(storage: StorageLike | null | undefined): void {
  if (!storage) return;
  try {
    storage.removeItem(LAB_STORAGE_KEY);
  } catch {
    // Sin acceso a storage no hay nada que limpiar.
  }
}

export function getTokenRows(settings: LabSettings, resolvedMode: ResolvedMode): TokenRow[] {
  const accent = findAccentOption(settings.accent);
  const radius = findRadiusOption(settings.radius);
  const tokens = getAccentTokens(settings.accent);
  const accentLabel = accent.label;

  return [
    {
      name: "--rmd-primary-color",
      value: tokens.primaryColor,
      description: `Primario (acento ${accentLabel})`,
    },
    {
      name: "--rmd-on-primary-color",
      value: tokens.onPrimaryColor,
      description: "Texto sobre color primario (contraste WCAG)",
    },
    {
      name: "--rmd-secondary-color",
      value: tokens.secondaryColor,
      description: `Secundario (acento ${accentLabel})`,
    },
    {
      name: "--rmd-on-secondary-color",
      value: tokens.onSecondaryColor,
      description: "Texto sobre color secundario",
    },
    {
      name: "--rmd-border-radius-sm",
      value: radius.values.sm,
      description: `Radio pequeño (${radius.label})`,
    },
    {
      name: "--rmd-border-radius-md",
      value: radius.values.md,
      description: `Radio medio (${radius.label})`,
    },
    {
      name: "--rmd-border-radius-lg",
      value: radius.values.lg,
      description: `Radio grande (${radius.label})`,
    },
    {
      name: "--rmd-background-color",
      value: resolvedMode === "dark" ? "#121212" : "#fafafa",
      description: "Fondo base según el modo resuelto",
    },
  ];
}

export function getLabSnippet(settings: LabSettings, resolvedMode: ResolvedMode): string {
  const accent = findAccentOption(settings.accent);
  const radius = findRadiusOption(settings.radius);
  const tokens = getAccentTokens(settings.accent);
  const radiusVars = getRadiusCssVariables(settings.radius);

  const radiusLines = Object.entries(radiusVars)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");

  return `/* ReactMD Lab · ${accent.label} · modo ${resolvedMode} · radio ${radius.label} */

// Configuración base del tema en _everything.scss
@forward "@react-md/core" with (
  $color-scheme: light,
  $disable-default-root-theme: true,
  $disable-dark-elevation: false,
  $primary-color: ${tokens.primaryColor},
  $secondary-color: ${tokens.secondaryColor},
  $icon-disable-font: true
);

/* Tokens activos sobre :root */
:root {
  color-scheme: ${resolvedMode};
  --rmd-primary-color: ${tokens.primaryColor};
  --rmd-on-primary-color: ${tokens.onPrimaryColor};
  --rmd-secondary-color: ${tokens.secondaryColor};
  --rmd-on-secondary-color: ${tokens.onSecondaryColor};
${radiusLines}
}`;
}

export function buildThemeInitScript(): string {
  const accents: Record<string, Record<string, string>> = {};
  for (const option of ACCENT_OPTIONS) {
    accents[option.value] = getAccentCssVariables(option.value);
  }

  const radii: Record<string, Record<string, string>> = {};
  for (const option of RADIUS_OPTIONS) {
    radii[option.value] = getRadiusCssVariables(option.value);
  }

  const config = JSON.stringify({
    key: LAB_STORAGE_KEY,
    defaults: DEFAULT_LAB_SETTINGS,
    accents,
    radii,
  }).replace(/</g, "\\u003c");

  return `(function(){try{
var c=${config};
var s=Object.assign({},c.defaults);
try{var raw=window.localStorage.getItem(c.key);if(raw){var p=JSON.parse(raw);if(p&&typeof p==="object"){if(p.mode==="light"||p.mode==="dark"||p.mode==="system")s.mode=p.mode;if(c.accents[p.accent])s.accent=p.accent;if(c.radii[p.radius])s.radius=p.radius;if(typeof p.motion==="boolean")s.motion=p.motion;}}}catch(e){}
var mq=typeof window.matchMedia==="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;
var prefersDark=!!(mq&&mq.matches);
var resolved=s.mode==="dark"||(s.mode==="system"&&prefersDark)?"dark":"light";
var root=document.documentElement;
root.dataset.mode=s.mode;
root.dataset.theme=resolved;
root.dataset.accent=s.accent;
root.dataset.radius=s.radius;
root.dataset.motion=s.motion?"on":"off";
var tokens=Object.assign({},c.accents[s.accent]||c.accents[c.defaults.accent],c.radii[s.radius]||c.radii[c.defaults.radius]);
Object.keys(tokens).forEach(function(name){root.style.setProperty(name,tokens[name]);});
}catch(e){}})();`;
}

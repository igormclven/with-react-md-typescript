import { spyOnMatchMedia } from "@react-md/core/test-utils/vitest";
import { describe, expect, it, vi } from "vitest";

import {
  ACCENT_OPTIONS,
  DEFAULT_LAB_SETTINGS,
  LAB_STORAGE_KEY,
  MODE_OPTIONS,
  RADIUS_OPTIONS,
  buildThemeCssVariables,
  buildThemeInitScript,
  clearStoredSettings,
  getAccentCssVariables,
  getAccentTokens,
  getLabSnippet,
  getRadiusCssVariables,
  getTokenRows,
  isAccentName,
  isDefaultSettings,
  isModeName,
  isRadiusName,
  loadStoredSettings,
  mergeLabSettings,
  parseLabSettings,
  resolveMode,
  saveStoredSettings,
  settingsEqual,
  type LabSettings,
  type StorageLike,
} from "@/lib/lab-settings";

function createMemoryStorage(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

describe("lab-settings", () => {
  it("expone opciones y defaults consistentes", () => {
    expect(DEFAULT_LAB_SETTINGS).toEqual({
      mode: "system",
      accent: "purple",
      radius: "standard",
      motion: true,
    });
    expect(MODE_OPTIONS.map((option) => option.value)).toEqual(["light", "dark", "system"]);
    expect(ACCENT_OPTIONS.map((option) => option.value)).toEqual([
      "purple",
      "blue",
      "teal",
      "orange",
    ]);
    expect(RADIUS_OPTIONS.map((option) => option.value)).toEqual([
      "compact",
      "standard",
      "rounded",
    ]);
  });

  it("valida nombres de modo, acento y radio", () => {
    expect(isModeName("dark")).toBe(true);
    expect(isModeName("sepia")).toBe(false);
    expect(isAccentName("teal")).toBe(true);
    expect(isAccentName("red")).toBe(false);
    expect(isRadiusName("rounded")).toBe(true);
    expect(isRadiusName("pill")).toBe(false);
  });

  it("resuelve el modo system según la preferencia oscura", () => {
    expect(resolveMode("light", true)).toBe("light");
    expect(resolveMode("dark", false)).toBe("dark");
    expect(resolveMode("system", true)).toBe("dark");
    expect(resolveMode("system", false)).toBe("light");
  });

  it("parsea ajustes parciales o inválidos con defaults seguros", () => {
    expect(parseLabSettings(null)).toBeNull();
    expect(parseLabSettings("dark")).toBeNull();
    expect(parseLabSettings([])).toBeNull();
    expect(
      parseLabSettings({ mode: "dark", accent: "teal", radius: "rounded", motion: false }),
    ).toEqual({
      mode: "dark",
      accent: "teal",
      radius: "rounded",
      motion: false,
    });
    expect(
      parseLabSettings({ mode: "sepia", accent: "red", radius: "pill", motion: "no" }),
    ).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettings({ accent: "blue" })).toEqual({
      ...DEFAULT_LAB_SETTINGS,
      accent: "blue",
    });
  });

  it("fusiona cambios ignorando valores inválidos", () => {
    const current: LabSettings = { ...DEFAULT_LAB_SETTINGS };
    expect(mergeLabSettings(current, { mode: "dark", accent: "blue", motion: false })).toEqual({
      mode: "dark",
      accent: "blue",
      radius: "standard",
      motion: false,
    });
    expect(
      mergeLabSettings(current, {
        mode: "sepia" as LabSettings["mode"],
        radius: "pill" as LabSettings["radius"],
      }),
    ).toEqual(current);
  });

  it("calcula tokens de acento con contraste WCAG", () => {
    expect(getAccentTokens("purple")).toEqual({
      primaryColor: "#9c27b0",
      onPrimaryColor: "#ffffff",
      secondaryColor: "#ff4081",
      onSecondaryColor: "#000000",
    });
    expect(getAccentCssVariables("blue")).toEqual({
      "--rmd-primary-color": "#1565c0",
      "--rmd-on-primary-color": "#ffffff",
      "--rmd-secondary-color": "#ff9100",
      "--rmd-on-secondary-color": "#000000",
    });
    expect(getAccentTokens("teal").onPrimaryColor).toBe("#ffffff");
  });

  it("genera variables de radio y tokens CSS combinados", () => {
    const radius = getRadiusCssVariables("rounded");
    expect(radius["--rmd-border-radius-none"]).toBe("0rem");
    expect(radius["--rmd-border-radius-sm"]).toBe("0.875rem");
    expect(radius["--rmd-border-radius-full"]).toBe("50%");

    const variables = buildThemeCssVariables({
      mode: "dark",
      accent: "teal",
      radius: "compact",
      motion: false,
    });
    expect(variables["--rmd-primary-color"]).toBe("#00796b");
    expect(variables["--rmd-border-radius-md"]).toBe("0.375rem");
  });

  it("gestiona almacenamiento seguro y tolerante a errores", () => {
    const storage = createMemoryStorage();
    expect(loadStoredSettings(storage)).toBeNull();

    saveStoredSettings(storage, { ...DEFAULT_LAB_SETTINGS, mode: "dark" });
    expect(storage.data.get(LAB_STORAGE_KEY)).toContain('"mode":"dark"');
    expect(loadStoredSettings(storage)).toEqual({ ...DEFAULT_LAB_SETTINGS, mode: "dark" });

    storage.setItem(LAB_STORAGE_KEY, "{json roto");
    expect(loadStoredSettings(storage)).toBeNull();

    clearStoredSettings(storage);
    expect(storage.data.has(LAB_STORAGE_KEY)).toBe(false);
    expect(loadStoredSettings(null)).toBeNull();
    expect(loadStoredSettings(undefined)).toBeNull();

    const throwingStorage: StorageLike = {
      getItem() {
        throw new Error("bloqueado");
      },
      setItem() {
        throw new Error("lleno");
      },
      removeItem() {
        throw new Error("bloqueado");
      },
    };
    expect(() => loadStoredSettings(throwingStorage)).not.toThrow();
    expect(loadStoredSettings(throwingStorage)).toBeNull();
    expect(() => saveStoredSettings(throwingStorage, DEFAULT_LAB_SETTINGS)).not.toThrow();
    expect(() => clearStoredSettings(throwingStorage)).not.toThrow();
  });

  it("compara ajustes y detecta defaults", () => {
    expect(settingsEqual(DEFAULT_LAB_SETTINGS, { ...DEFAULT_LAB_SETTINGS })).toBe(true);
    expect(settingsEqual(DEFAULT_LAB_SETTINGS, { ...DEFAULT_LAB_SETTINGS, motion: false })).toBe(
      false,
    );
    expect(isDefaultSettings(DEFAULT_LAB_SETTINGS)).toBe(true);
    expect(isDefaultSettings({ ...DEFAULT_LAB_SETTINGS, accent: "blue" })).toBe(false);
  });

  it("construye el snippet y las filas del inspector", () => {
    const snippet = getLabSnippet(
      { mode: "dark", accent: "blue", radius: "rounded", motion: true },
      "dark",
    );
    expect(snippet).toContain("ReactMD Lab · Azul · modo dark · radio Redondeado");
    expect(snippet).toContain("--rmd-primary-color: #1565c0;");
    expect(snippet).toContain("--rmd-border-radius-md: 1.25rem;");

    const rows = getTokenRows(
      { mode: "dark", accent: "purple", radius: "standard", motion: true },
      "dark",
    );
    expect(rows).toHaveLength(8);
    expect(rows.find((row) => row.name === "--rmd-primary-color")?.value).toBe("#9c27b0");
    expect(rows.find((row) => row.name === "--rmd-background-color")?.value).toBe("#121212");
  });

  it("construye un script de arranque seguro y aplicable", () => {
    const script = buildThemeInitScript();
    expect(script).toContain(LAB_STORAGE_KEY);
    expect(script).not.toContain("</script");

    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({ mode: "dark", accent: "blue", radius: "compact", motion: false }),
    );
    new Function(script)();

    const root = document.documentElement;
    expect(root.dataset.mode).toBe("dark");
    expect(root.dataset.theme).toBe("dark");
    expect(root.dataset.accent).toBe("blue");
    expect(root.dataset.radius).toBe("compact");
    expect(root.dataset.motion).toBe("off");
    expect(root.style.getPropertyValue("--rmd-primary-color")).toBe("#1565c0");
    expect(root.style.getPropertyValue("--rmd-border-radius-sm")).toBe("0.25rem");
  });

  it("resuelve system oscuro desde el script de arranque", () => {
    const matchMedia = spyOnMatchMedia((query) => query.includes("prefers-color-scheme: dark"));
    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({ ...DEFAULT_LAB_SETTINGS, mode: "system" }),
    );
    new Function(buildThemeInitScript())();

    expect(document.documentElement.dataset.theme).toBe("dark");
    matchMedia.mockRestore();
    vi.restoreAllMocks();
  });
});

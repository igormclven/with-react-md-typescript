"use client";

import { DEFAULT_DARK_THEME, DEFAULT_LIGHT_THEME } from "@react-md/core/theme/constants";
import { ThemeProvider } from "@react-md/core/theme/ThemeProvider";
import { type ColorSchemeContext } from "@react-md/core/theme/types";
import { ColorSchemeProvider } from "@react-md/core/theme/useColorScheme";
import { useColorSchemeMetaTag } from "@react-md/core/theme/useColorSchemeMetaTag";
import { TRANSITION_CONFIG } from "@react-md/core/transition/config";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_LAB_SETTINGS,
  buildThemeCssVariables,
  clearStoredSettings,
  findAccentOption,
  getAccentTokens,
  isDefaultSettings,
  loadStoredSettings,
  mergeLabSettings,
  resolveMode,
  saveStoredSettings,
  type LabSettings,
  type ModeName,
  type ResolvedMode,
} from "@/lib/lab-settings";

export interface LabContextValue {
  settings: LabSettings;
  resolvedMode: ResolvedMode;
  ready: boolean;
  updateSettings: (patch: Partial<LabSettings>) => void;
  setMode: (mode: ModeName) => void;
  resetSettings: () => void;
}

const LabContext = createContext<LabContextValue | null>(null);

const DARK_QUERY = "(prefers-color-scheme: dark)";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readPrefersDark(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(DARK_QUERY).matches;
}

function applyThemeToDom(settings: LabSettings, resolvedMode: ResolvedMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.mode = settings.mode;
  root.dataset.theme = resolvedMode;
  root.dataset.accent = settings.accent;
  root.dataset.radius = settings.radius;
  root.dataset.motion = settings.motion ? "on" : "off";

  const variables = buildThemeCssVariables(settings);
  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, value);
  }
}

export function LabProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<LabSettings>(DEFAULT_LAB_SETTINGS);
  const [ready, setReady] = useState(false);
  const [prefersDark, setPrefersDark] = useState(false);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      const stored = loadStoredSettings(getStorage());
      if (stored !== null) {
        setSettings(stored);
      }
      setPrefersDark(readPrefersDark());
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const query = window.matchMedia(DARK_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersDark(event.matches);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const resolvedMode = resolveMode(settings.mode, prefersDark);

  useEffect(() => {
    if (!ready) return;
    applyThemeToDom(settings, resolvedMode);
  }, [ready, resolvedMode, settings]);

  useEffect(() => {
    const previous = TRANSITION_CONFIG.disabled;
    TRANSITION_CONFIG.disabled = previous || !settings.motion;
    return () => {
      TRANSITION_CONFIG.disabled = previous;
    };
  }, [settings.motion]);

  useEffect(() => {
    if (!ready) return;
    const storage = getStorage();
    if (isDefaultSettings(settings)) {
      clearStoredSettings(storage);
    } else {
      saveStoredSettings(storage, settings);
    }
  }, [ready, settings]);

  const updateSettings = useCallback((patch: Partial<LabSettings>) => {
    setSettings((current) => mergeLabSettings(current, patch));
  }, []);

  const setMode = useCallback((mode: ModeName) => {
    setSettings((current) => mergeLabSettings(current, { mode }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_LAB_SETTINGS);
    clearStoredSettings(getStorage());
  }, []);

  const setColorScheme = useCallback((next: ModeName | ((prev: ModeName) => ModeName)) => {
    setSettings((current) => {
      const mode = typeof next === "function" ? next(current.mode) : next;
      return mergeLabSettings(current, { mode });
    });
  }, []);

  const colorSchemeValue = useMemo<ColorSchemeContext>(
    () => ({
      colorScheme: settings.mode,
      currentColor: resolvedMode,
      setColorScheme,
    }),
    [resolvedMode, setColorScheme, settings.mode],
  );

  const baseTheme = resolvedMode === "dark" ? DEFAULT_DARK_THEME : DEFAULT_LIGHT_THEME;
  const accentTokens = useMemo(() => getAccentTokens(settings.accent), [settings.accent]);
  const theme = useMemo(
    () => ({
      ...baseTheme,
      ...accentTokens,
    }),
    [accentTokens, baseTheme],
  );

  useColorSchemeMetaTag({ colorScheme: resolvedMode });

  const value = useMemo<LabContextValue>(
    () => ({ settings, resolvedMode, ready, updateSettings, setMode, resetSettings }),
    [ready, resetSettings, resolvedMode, setMode, settings, updateSettings],
  );

  return (
    <ColorSchemeProvider value={colorSchemeValue}>
      <ThemeProvider theme={theme}>
        <LabContext.Provider value={value}>{children}</LabContext.Provider>
      </ThemeProvider>
    </ColorSchemeProvider>
  );
}

export function useLabSettings(): LabContextValue {
  const context = useContext(LabContext);
  if (context === null) {
    throw new Error("useLabSettings debe usarse dentro de LabProvider");
  }
  return context;
}

export function getAccentOptionLabel(settings: LabSettings): string {
  return findAccentOption(settings.accent).label;
}

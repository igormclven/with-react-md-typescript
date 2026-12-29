import { spyOnMatchMedia } from "@react-md/core/test-utils/vitest";
import { describe, expect, it, vi } from "vitest";

import { useLabSettings } from "@/components/lab/lab-provider";
import { DEFAULT_LAB_SETTINGS, LAB_STORAGE_KEY } from "@/lib/lab-settings";

import { act, renderWithProviders, screen, userEvent, waitFor } from "./test-utils";

function Consumer() {
  const { settings, resolvedMode, ready, updateSettings, setMode, resetSettings } =
    useLabSettings();

  return (
    <div>
      <span data-testid="ready">{String(ready)}</span>
      <span data-testid="settings">{JSON.stringify(settings)}</span>
      <span data-testid="resolved">{resolvedMode}</span>
      <button type="button" onClick={() => updateSettings({ mode: "dark" })}>
        modo oscuro
      </button>
      <button type="button" onClick={() => updateSettings({ accent: "blue" })}>
        acento azul
      </button>
      <button type="button" onClick={() => updateSettings({ radius: "rounded" })}>
        radio redondeado
      </button>
      <button type="button" onClick={() => updateSettings({ motion: false })}>
        sin movimiento
      </button>
      <button type="button" onClick={() => setMode("light")}>
        modo claro
      </button>
      <button type="button" onClick={resetSettings}>
        restablecer
      </button>
    </div>
  );
}

describe("LabProvider", () => {
  it("inicia con defaults, aplica atributos y variables al DOM", async () => {
    renderWithProviders(<Consumer />);

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("true");
    });
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");

    await waitFor(() => {
      expect(document.documentElement.dataset.mode).toBe("system");
      expect(document.documentElement.dataset.theme).toBe("light");
      expect(document.documentElement.dataset.accent).toBe("purple");
      expect(document.documentElement.dataset.radius).toBe("standard");
      expect(document.documentElement.dataset.motion).toBe("on");
    });
    expect(document.documentElement.style.getPropertyValue("--rmd-primary-color")).toBe("#9c27b0");
    expect(window.localStorage.getItem(LAB_STORAGE_KEY)).toBeNull();
  });

  it("actualiza modo, acento, radio y movimiento, persiste y restablece", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Consumer />);

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("true");
    });

    await user.click(screen.getByRole("button", { name: "modo oscuro" }));
    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe("dark");
    });
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
    expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toMatchObject({
      mode: "dark",
    });

    await user.click(screen.getByRole("button", { name: "acento azul" }));
    await waitFor(() => {
      expect(document.documentElement.style.getPropertyValue("--rmd-primary-color")).toBe(
        "#1565c0",
      );
    });
    expect(document.documentElement.dataset.accent).toBe("blue");
    expect(document.documentElement.style.getPropertyValue("--rmd-secondary-color")).toBe(
      "#ff9100",
    );

    await user.click(screen.getByRole("button", { name: "radio redondeado" }));
    await waitFor(() => {
      expect(document.documentElement.style.getPropertyValue("--rmd-border-radius-md")).toBe(
        "1.25rem",
      );
    });
    expect(document.documentElement.dataset.radius).toBe("rounded");

    await user.click(screen.getByRole("button", { name: "sin movimiento" }));
    await waitFor(() => {
      expect(document.documentElement.dataset.motion).toBe("off");
    });
    expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual({
      mode: "dark",
      accent: "blue",
      radius: "rounded",
      motion: false,
    });

    await user.click(screen.getByRole("button", { name: "restablecer" }));
    await waitFor(() => {
      expect(document.documentElement.dataset.mode).toBe("system");
      expect(document.documentElement.dataset.accent).toBe("purple");
      expect(document.documentElement.dataset.motion).toBe("on");
    });
    expect(document.documentElement.style.getPropertyValue("--rmd-primary-color")).toBe("#9c27b0");
    expect(window.localStorage.getItem(LAB_STORAGE_KEY)).toBeNull();
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
  });

  it("restaura ajustes guardados desde localStorage", async () => {
    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({ mode: "dark", accent: "teal", radius: "rounded", motion: false }),
    );
    renderWithProviders(<Consumer />);

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("true");
      expect(document.documentElement.dataset.mode).toBe("dark");
    });
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.dataset.accent).toBe("teal");
    expect(document.documentElement.dataset.radius).toBe("rounded");
    expect(document.documentElement.dataset.motion).toBe("off");
    expect(document.documentElement.style.getPropertyValue("--rmd-primary-color")).toBe("#00796b");
    expect(document.documentElement.style.getPropertyValue("--rmd-border-radius-md")).toBe(
      "1.25rem",
    );
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
  });

  it("ignora almacenamiento inválido y tolera errores de storage", async () => {
    window.localStorage.setItem(LAB_STORAGE_KEY, "{roto");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("bloqueado");
    });

    renderWithProviders(<Consumer />);
    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("true");
      expect(document.documentElement.dataset.mode).toBe("system");
    });
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
  });

  it("resuelve el modo sistema y reacciona a cambios de prefers-color-scheme", async () => {
    const matchMedia = spyOnMatchMedia((query) => query.includes("prefers-color-scheme: dark"));
    renderWithProviders(<Consumer />);

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("true");
      expect(document.documentElement.dataset.theme).toBe("dark");
    });
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");

    act(() => {
      matchMedia.changeViewport(() => false);
    });

    await waitFor(() => {
      expect(screen.getByTestId("resolved")).toHaveTextContent("light");
      expect(document.documentElement.dataset.theme).toBe("light");
    });
  });
});

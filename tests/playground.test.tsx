import { describe, expect, it, vi } from "vitest";

import { Playground } from "@/components/lab/playground";
import { LAB_STORAGE_KEY } from "@/lib/lab-settings";

import { renderWithProviders, screen, userEvent, waitFor } from "./test-utils";

async function renderPlayground() {
  renderWithProviders(<Playground />);
  await waitFor(() => {
    expect(document.documentElement.dataset.mode).toBe("system");
  });
}

describe("Playground", () => {
  it("muestra la vista previa, los tokens y el snippet iniciales", async () => {
    await renderPlayground();

    expect(screen.getByTestId("preview-mode")).toHaveTextContent("Modo: Sistema (claro)");
    expect(screen.getByTestId("preview-accent")).toHaveTextContent("Acento: Morado");
    expect(screen.getByTestId("preview-radius")).toHaveTextContent("Radio: Estándar");
    expect(screen.getByTestId("preview-motion")).toHaveTextContent("Movimiento: activado");
    expect(screen.getByTestId("token-primary-color")).toHaveTextContent("#9c27b0");
    expect(screen.getByTestId("token-border-radius-md")).toHaveTextContent("0.75rem");
    expect(screen.getByTestId("lab-snippet")).toHaveTextContent("--rmd-primary-color: #9c27b0;");
    expect(screen.getByTestId("lab-snippet")).toHaveTextContent("--rmd-border-radius-md: 0.75rem;");
  });

  it("aplica modo, acento, radio y movimiento en vivo y persiste", async () => {
    const user = userEvent.setup();
    await renderPlayground();

    await user.click(screen.getByTestId("mode-dark"));
    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe("dark");
    });
    expect(screen.getByTestId("preview-mode")).toHaveTextContent("Modo: Oscuro (oscuro)");
    expect(screen.getByTestId("token-background-color")).toHaveTextContent("#121212");

    await user.click(screen.getByTestId("accent-blue"));
    await waitFor(() => {
      expect(document.documentElement.style.getPropertyValue("--rmd-primary-color")).toBe(
        "#1565c0",
      );
    });
    expect(screen.getByTestId("preview-accent")).toHaveTextContent("Acento: Azul");
    expect(screen.getByTestId("token-primary-color")).toHaveTextContent("#1565c0");
    expect(screen.getByTestId("token-on-primary-color")).toHaveTextContent("#ffffff");

    await user.click(screen.getByTestId("radius-rounded"));
    await waitFor(() => {
      expect(document.documentElement.style.getPropertyValue("--rmd-border-radius-md")).toBe(
        "1.25rem",
      );
    });
    expect(screen.getByTestId("preview-radius")).toHaveTextContent("Radio: Redondeado");
    expect(screen.getByTestId("token-border-radius-md")).toHaveTextContent("1.25rem");
    expect(screen.getByTestId("lab-snippet")).toHaveTextContent("--rmd-border-radius-md: 1.25rem;");

    const switchInput = screen.getByRole("switch", {
      name: "Permitir animaciones y transiciones",
    });
    expect(switchInput).toBeChecked();
    await user.click(switchInput);
    await waitFor(() => {
      expect(document.documentElement.dataset.motion).toBe("off");
    });
    expect(screen.getByTestId("preview-motion")).toHaveTextContent("Movimiento: reducido");

    expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual({
      mode: "dark",
      accent: "blue",
      radius: "rounded",
      motion: false,
    });
  });

  it("restablece todos los ajustes y limpia localStorage", async () => {
    const user = userEvent.setup();
    await renderPlayground();

    await user.click(screen.getByTestId("mode-dark"));
    await user.click(screen.getByTestId("accent-teal"));
    await user.click(screen.getByTestId("radius-compact"));
    await user.click(screen.getByTestId("reset-settings"));

    await waitFor(() => {
      expect(document.documentElement.dataset.mode).toBe("system");
      expect(document.documentElement.dataset.theme).toBe("light");
      expect(document.documentElement.dataset.accent).toBe("purple");
      expect(document.documentElement.dataset.radius).toBe("standard");
      expect(document.documentElement.dataset.motion).toBe("on");
    });
    expect(document.documentElement.style.getPropertyValue("--rmd-primary-color")).toBe("#9c27b0");
    expect(screen.getByTestId("preview-accent")).toHaveTextContent("Acento: Morado");
    expect(screen.getByTestId("preview-radius")).toHaveTextContent("Radio: Estándar");
    expect(screen.getByTestId("token-primary-color")).toHaveTextContent("#9c27b0");
    expect(window.localStorage.getItem(LAB_STORAGE_KEY)).toBeNull();
  });

  it("copia el snippet con la API Clipboard", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    await renderPlayground();

    await user.click(screen.getByTestId("copy-snippet"));

    await waitFor(() => {
      expect(screen.getByTestId("copy-status")).toHaveTextContent(
        "Snippet copiado al portapapeles.",
      );
    });
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("--rmd-primary-color: #9c27b0;"),
    );
    expect(screen.getByTestId("copy-snippet")).toHaveTextContent("Copiado");
  });

  it("usa el fallback execCommand si Clipboard no está disponible o falla", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error("sin permiso")),
      },
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: execCommand,
    });
    await renderPlayground();

    await user.click(screen.getByTestId("copy-snippet"));

    await waitFor(() => {
      expect(screen.getByTestId("copy-status")).toHaveTextContent(
        "Snippet copiado al portapapeles.",
      );
    });
    expect(execCommand).toHaveBeenCalledWith("copy");
  });

  it("muestra un mensaje de error si tampoco se puede usar el fallback", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error("sin permiso")),
      },
    });
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: vi.fn().mockReturnValue(false),
    });
    await renderPlayground();

    await user.click(screen.getByTestId("copy-snippet"));

    await waitFor(() => {
      expect(screen.getByTestId("copy-status")).toHaveTextContent(
        "No se pudo copiar automáticamente; selecciona el texto del snippet.",
      );
    });
  });
});

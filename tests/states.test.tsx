import { describe, expect, it, vi } from "vitest";

import RouteError from "@/app/error";
import { RouteOnePage } from "@/components/route-one-page";
import { NotFoundContent, RouteLoading } from "@/components/states";

import { renderWithProviders, screen, userEvent, waitFor } from "./test-utils";

describe("estados y ruta heredada", () => {
  it("muestra el estado de carga accesible", () => {
    renderWithProviders(<RouteLoading />);

    const loading = screen.getByTestId("route-loading");
    expect(loading).toHaveAttribute("aria-live", "polite");
    expect(screen.getByText("Cargando…")).toBeInTheDocument();
    expect(screen.getByText(/Preparando la siguiente vista/)).toBeInTheDocument();
  });

  it("muestra la página 404 con enlaces de recuperación", () => {
    renderWithProviders(<NotFoundContent />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Página no encontrada" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Ver componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
  });

  it("permite reintentar desde el estado de error", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    const error = Object.assign(new Error("Fallo de prueba"), { digest: "ref-123" });

    renderWithProviders(<RouteError error={error} reset={reset} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "No se pudo cargar esta vista" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Referencia: ref-123")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    await waitFor(() => {
      expect(reset).toHaveBeenCalledTimes(1);
    });
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
  });

  it("conserva la ruta heredada /route-1", () => {
    renderWithProviders(<RouteOnePage />);

    expect(screen.getByRole("heading", { level: 1, name: "Ruta 1" })).toBeInTheDocument();
    expect(screen.getByText("De Pages Router a App Router")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver galería de componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
  });
});

import { describe, expect, it } from "vitest";

import { HowItWorks } from "@/components/docs/how-it-works";

import { renderWithProviders, screen, within } from "./test-utils";

describe("HowItWorks", () => {
  it("muestra las secciones de documentación y los enlaces de referencia", () => {
    renderWithProviders(<HowItWorks />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Cómo funciona ReactMD Lab" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Pipeline de estilos" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Providers y layout expandible" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Iconos SVG locales" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tema dinámico y script de arranque" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Decisiones y compatibilidad" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Referencias" })).toBeInTheDocument();

    expect(screen.getByText(/disable-default-root-theme/)).toBeInTheDocument();
    expect(screen.getByText(/Sass 1\.109\.0/)).toBeInTheDocument();

    const references = screen.getByRole("heading", { name: "Referencias" }).closest("section");
    expect(references).not.toBeNull();
    if (references) {
      expect(
        within(references).getByRole("link", { name: "Instalación y configuración de ReactMD" }),
      ).toHaveAttribute("href", "https://react-md.dev/getting-started/installation");
      expect(within(references).getByRole("link", { name: "Next.js App Router" })).toHaveAttribute(
        "href",
        "https://nextjs.org/docs/app",
      );
    }
  });
});

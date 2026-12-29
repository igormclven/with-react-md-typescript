import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

import { renderWithProviders, screen, within } from "./test-utils";

describe("HomePage", () => {
  it("muestra el hero, las tarjetas y los enlaces principales", () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByRole("heading", { level: 1, name: "ReactMD Lab" })).toBeInTheDocument();
    const hero = screen.getByTestId("home-hero");
    expect(within(hero).getByRole("link", { name: "Explorar componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
    expect(within(hero).getByRole("link", { name: "Abrir laboratorio" })).toHaveAttribute(
      "href",
      "/laboratorio",
    );
    expect(within(hero).getByText(/Next\.js 16 · React 19 · ReactMD 7/)).toBeInTheDocument();
    expect(within(hero).getByText(/\$disable-default-root-theme: true/)).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Explora el laboratorio" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver componentes/ })).toHaveAttribute(
      "href",
      "/componentes",
    );
    expect(screen.getByRole("link", { name: /Leer la guía/ })).toHaveAttribute(
      "href",
      "/como-funciona",
    );
    expect(screen.getByRole("link", { name: /Visitar ruta/ })).toHaveAttribute("href", "/route-1");
  });

  it("explica la migración de ReactMD 2 a ReactMD 7", () => {
    renderWithProviders(<HomePage />);

    const section = screen.getByTestId("migration-section");
    expect(
      within(section).getByRole("heading", { name: "De react-md 2.1.1 a ReactMD 7" }),
    ).toBeInTheDocument();
    expect(within(section).getByRole("heading", { name: "Tipografía" })).toBeInTheDocument();
    expect(
      within(section).getByRole("heading", { name: "Layout y providers" }),
    ).toBeInTheDocument();
    expect(within(section).getByRole("heading", { name: "SCSS y tema" })).toBeInTheDocument();
    expect(within(section).getByText(/@forward "@react-md\/core" with/)).toBeInTheDocument();
    expect(within(section).getAllByText(/Typography/).length).toBeGreaterThan(0);
  });

  it("documenta el SSR y los providers en la portada", () => {
    renderWithProviders(<HomePage />);

    const section = screen.getByTestId("ssr-proof");
    expect(
      within(section).getByRole("heading", {
        name: "SSR, hidratación y CSS variables sin parpadeos",
      }),
    ).toBeInTheDocument();
    expect(within(section).getByText("Piezas clave")).toBeInTheDocument();
    expect(within(section).getAllByText(/RootHtml/).length).toBeGreaterThan(0);
    expect(within(section).getAllByText(/CoreProviders ssr/).length).toBeGreaterThan(0);
    expect(within(section).getByText(/layout\.tsx · providers/)).toBeInTheDocument();
  });
});

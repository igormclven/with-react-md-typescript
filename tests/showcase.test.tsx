import { describe, expect, it } from "vitest";

import { ComponentShowcase } from "@/components/showcase/component-showcase";

import { renderWithProviders, screen, userEvent, waitFor, within } from "./test-utils";

async function renderShowcase() {
  renderWithProviders(<ComponentShowcase />);
  await waitFor(() => {
    expect(screen.getByTestId("section-botones")).toBeInTheDocument();
  });
}

describe("ComponentShowcase", () => {
  it("renderiza todas las secciones de la galería", async () => {
    await renderShowcase();

    expect(screen.getByRole("heading", { name: "Botones" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Formulario, Select y Autocomplete" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Selección y controles" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tabs" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Overlays y feedback" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Datos, tarjetas y progreso" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tree" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Componente" })).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getAllByRole("progressbar").length).toBe(2);
  });

  it("incrementa el contador y completa AsyncButton", async () => {
    const user = userEvent.setup();
    await renderShowcase();

    const countButton = screen.getByRole("button", { name: /Contar clic/i });
    await user.click(countButton);
    expect(screen.getByTestId("button-counter")).toHaveTextContent("Clics registrados: 1");
    await user.click(countButton);
    expect(screen.getByTestId("button-counter")).toHaveTextContent("Clics registrados: 2");

    expect(screen.getByTestId("async-status")).toHaveTextContent("Listo para probar");
    await user.click(screen.getByRole("button", { name: /Simular envío/i }));
    await waitFor(
      () => {
        expect(screen.getByTestId("async-status")).toHaveTextContent("Envío completado");
      },
      { timeout: 2000 },
    );
  });

  it("valida el formulario, muestra el éxito y limpia los campos", async () => {
    const user = userEvent.setup();
    await renderShowcase();

    await user.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(await screen.findByText("Escribe tu nombre (mínimo 2 caracteres).")).toBeInTheDocument();
    expect(screen.getByText("Introduce un correo electrónico válido.")).toBeInTheDocument();
    expect(screen.getByText("Cuéntanos un poco más (mínimo 10 caracteres).")).toBeInTheDocument();
    expect(screen.getByTestId("form-status")).not.toHaveTextContent("Mensaje listo para enviar.");

    await user.type(screen.getByLabelText("Nombre"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Correo electrónico"), "ada@example.com");
    await user.type(screen.getByLabelText("Mensaje"), "Hola desde ReactMD Lab");
    await user.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    await waitFor(() => {
      expect(screen.getByTestId("form-status")).toHaveTextContent("Mensaje listo para enviar.");
    });
    expect(screen.getByTestId("form-status")).toHaveTextContent("Ada Lovelace");
    expect(screen.getByLabelText("Nombre")).toHaveValue("Ada Lovelace");
    expect(screen.getByTestId("select-value")).toHaveTextContent("typescript");

    await user.click(screen.getByRole("button", { name: "Limpiar formulario" }));
    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Correo electrónico")).toHaveValue("");
    expect(screen.getByLabelText("Mensaje")).toHaveValue("");
    expect(screen.getByTestId("form-status")).not.toHaveTextContent("Mensaje listo para enviar.");
  });

  it("permite cambiar checkbox, switch, radio y slider", async () => {
    const user = userEvent.setup();
    await renderShowcase();

    await user.click(screen.getByRole("switch", { name: "Modo compacto" }));
    expect(screen.getByTestId("toggle-status")).toHaveTextContent("Modo compacto: activado");

    await user.click(screen.getByRole("radio", { name: "Avanzado" }));
    expect(screen.getByTestId("radio-value")).toHaveTextContent("Nivel seleccionado: avanzado");

    const slider = screen.getByRole("slider", { name: "Nivel de detalle" });
    slider.focus();
    await user.keyboard("{ArrowRight}");
    await waitFor(() => {
      expect(screen.getByTestId("slider-value")).toHaveTextContent("Valor del slider: 70");
    });
  });

  it("cambia de pestaña con clic y con teclado", async () => {
    const user = userEvent.setup();
    await renderShowcase();

    const resumen = screen.getByRole("tab", { name: "Resumen" });
    const codigo = screen.getByRole("tab", { name: "Código" });
    expect(resumen).toHaveAttribute("aria-selected", "true");
    expect(codigo).toHaveAttribute("aria-selected", "false");

    await user.click(codigo);
    expect(codigo).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/Código\./)).toBeVisible();

    codigo.focus();
    await user.keyboard("{ArrowRight}");
    const accesibilidad = screen.getByRole("tab", { name: "Accesibilidad" });
    expect(accesibilidad).toHaveFocus();
    expect(accesibilidad).toHaveAttribute("aria-selected", "true");
  });

  it("abre y cierra el diálogo, el menú y muestra un toast", async () => {
    const user = userEvent.setup();
    await renderShowcase();

    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(within(dialog).getByText("Diálogo de ReactMD")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Abrir menú de acciones" }));
    await user.click(await screen.findByRole("menuitem", { name: "Exportar tokens" }));
    await waitFor(() => {
      expect(screen.getByTestId("menu-status")).toHaveTextContent("Exportar tokens");
    });

    await user.click(screen.getByRole("button", { name: /Mostrar notificación/i }));
    expect(await screen.findByText("Cambios guardados en el laboratorio")).toBeInTheDocument();
  });

  it("expande paneles y muestra el árbol de archivos", async () => {
    const user = userEvent.setup();
    await renderShowcase();

    const secondHeader = screen.getByRole("button", {
      name: "¿Se puede cambiar el tema sin recargar?",
    });
    expect(secondHeader).toHaveAttribute("aria-expanded", "false");
    await user.click(secondHeader);
    await waitFor(() => {
      expect(secondHeader).toHaveAttribute("aria-expanded", "true");
    });
    expect(screen.getByText(/El laboratorio cambia variables como/i)).toBeInTheDocument();

    const tree = screen.getByRole("tree", {
      name: "Estructura del proyecto ReactMD Lab",
    });
    expect(within(tree).getByText("lab-settings.ts")).toBeInTheDocument();
    expect(within(tree).getByText("page.tsx")).toBeInTheDocument();
  });
});

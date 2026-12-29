import { expect, test } from "@playwright/test";

test("carga la portada con estilos, navegación y sin errores de consola", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("/");
  await expect(page).toHaveTitle("ReactMD Lab");
  await expect(page.getByRole("heading", { level: 1, name: "ReactMD Lab" })).toBeVisible();
  await expect(page.getByTestId("home-hero")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Repositorio en GitHub" })).toBeVisible();
  await expect(page.locator(".rmd-app-bar")).toBeVisible();
  await expect(page.locator(".lab-footer")).toBeVisible();
  await expect(page.getByRole("link", { name: "Explorar componentes" })).toHaveAttribute(
    "href",
    "/componentes",
  );

  const appBarBackground = await page
    .locator(".rmd-app-bar")
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(appBarBackground).not.toBe("rgba(0, 0, 0, 0)");
  expect(errors).toEqual([]);
});

test("navega por las cinco rutas con la navegación lateral", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });

  await nav.getByRole("link", { name: "Componentes" }).click();
  await expect(page).toHaveURL(/\/componentes$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Componentes de ReactMD 7" }),
  ).toBeVisible();
  await expect(nav.getByRole("link", { name: "Componentes" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  await nav.getByRole("link", { name: "Laboratorio" }).click();
  await expect(page).toHaveURL(/\/laboratorio$/);
  await expect(page.getByRole("heading", { level: 1, name: "Laboratorio de tema" })).toBeVisible();

  await nav.getByRole("link", { name: "Cómo funciona" }).click();
  await expect(page).toHaveURL(/\/como-funciona$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Cómo funciona ReactMD Lab" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Ruta 1" }).click();
  await expect(page).toHaveURL(/\/route-1$/);
  await expect(page.getByRole("heading", { level: 1, name: "Ruta 1" })).toBeVisible();

  await nav.getByRole("link", { name: "Inicio" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "ReactMD Lab" })).toBeVisible();
});

test("interactúa con botones, formulario, tabs y autocomplete en la galería", async ({ page }) => {
  await page.goto("/componentes");
  await expect(
    page.getByRole("heading", { level: 1, name: "Componentes de ReactMD 7" }),
  ).toBeVisible();

  const countButton = page.getByRole("button", { name: /Contar clic/i });
  await countButton.click();
  await expect(page.getByTestId("button-counter")).toContainText("Clics registrados: 1");
  await countButton.click();
  await expect(page.getByTestId("button-counter")).toContainText("Clics registrados: 2");

  await page.getByRole("button", { name: /Simular envío/i }).click();
  await expect(page.getByTestId("async-status")).toHaveText("Envío completado", {
    timeout: 4000,
  });

  await page.getByRole("button", { name: "Enviar mensaje" }).click();
  await expect(page.getByText("Escribe tu nombre (mínimo 2 caracteres).")).toBeVisible();
  await expect(page.getByText("Introduce un correo electrónico válido.")).toBeVisible();

  await page.getByLabel("Nombre").fill("Ada Lovelace");
  await page.getByLabel("Correo electrónico").fill("ada@example.com");
  await page.getByLabel("Mensaje").fill("Hola desde ReactMD Lab");
  await page.getByRole("button", { name: "Enviar mensaje" }).click();
  await expect(page.getByTestId("form-status")).toContainText("Mensaje listo para enviar.");
  await expect(page.getByTestId("form-status")).toContainText("Ada Lovelace");

  await page.getByRole("button", { name: "Limpiar formulario" }).click();
  await expect(page.getByLabel("Nombre")).toHaveValue("");
  await expect(page.getByLabel("Correo electrónico")).toHaveValue("");

  const fruit = page.getByLabel("Fruta favorita");
  await fruit.click();
  await fruit.fill("Man");
  await page.getByRole("option", { name: "Manzana" }).click();
  await expect(fruit).toHaveValue("Manzana");

  const tabs = page.getByRole("tablist", { name: "Detalles de ReactMD Lab" });
  await tabs.getByRole("tab", { name: "Código" }).click();
  await expect(tabs.getByRole("tab", { name: "Código" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel", { name: "Código" })).toContainText("Código.");

  await tabs.getByRole("tab", { name: "Código" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.getByRole("tab", { name: "Accesibilidad" })).toBeFocused();
  await expect(tabs.getByRole("tab", { name: "Accesibilidad" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("interactúa con selección, diálogo, menú, toast, expansión y árbol", async ({ page }) => {
  await page.goto("/componentes");

  await page.getByText("Modo compacto", { exact: true }).click();
  await expect(page.getByTestId("toggle-status")).toContainText("Modo compacto: activado");

  await page.getByText("Avanzado", { exact: true }).click();
  await expect(page.getByTestId("radio-value")).toContainText("Nivel seleccionado: avanzado");

  const slider = page.getByRole("slider", { name: "Nivel de detalle" });
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("slider-value")).toContainText("Valor del slider: 70");

  await page.getByRole("button", { name: "Abrir diálogo" }).click();
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Diálogo de ReactMD")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  await page.getByRole("button", { name: "Abrir menú de acciones" }).click();
  await page.getByRole("menuitem", { name: "Exportar tokens" }).click();
  await expect(page.getByTestId("menu-status")).toContainText("Exportar tokens");

  await page.getByRole("button", { name: /Mostrar notificación/i }).click();
  await expect(page.getByText("Cambios guardados en el laboratorio")).toBeVisible();

  const panelButton = page.getByRole("button", {
    name: "¿Se puede cambiar el tema sin recargar?",
  });
  await expect(panelButton).toHaveAttribute("aria-expanded", "false");
  await panelButton.click();
  await expect(panelButton).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText(/El laboratorio cambia variables como/)).toBeVisible();

  const tree = page.getByRole("tree", { name: "Estructura del proyecto ReactMD Lab" });
  await expect(tree).toBeVisible();
  await expect(tree.getByText("lab-settings.ts")).toBeVisible();
  await expect(tree.getByText("page.tsx")).toBeVisible();
});

test("persiste el tema del laboratorio, copia el snippet y restablece los valores", async ({
  page,
}) => {
  await page.goto("/laboratorio");
  await expect(page.getByRole("heading", { level: 1, name: "Laboratorio de tema" })).toBeVisible();
  await expect(page.getByTestId("preview-accent")).toContainText("Morado");

  await page.getByTestId("mode-dark").click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByTestId("accent-blue").click();
  await expect(page.locator("html")).toHaveAttribute("data-accent", "blue");
  await expect(page.getByTestId("token-primary-color")).toHaveText("#1565c0");
  expect(
    await page.evaluate(() =>
      document.documentElement.style.getPropertyValue("--rmd-primary-color").trim(),
    ),
  ).toBe("#1565c0");

  await page.getByTestId("radius-rounded").click();
  await expect(page.locator("html")).toHaveAttribute("data-radius", "rounded");
  await expect(page.getByTestId("token-border-radius-md")).toHaveText("1.25rem");

  await page.getByText("Permitir animaciones y transiciones", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.getByTestId("preview-motion")).toContainText("reducido");

  await expect(page.getByTestId("lab-snippet")).toContainText("--rmd-primary-color: #1565c0;");
  await expect(page.getByTestId("lab-snippet")).toContainText("--rmd-border-radius-md: 1.25rem;");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-accent", "blue");
  await expect(page.locator("html")).toHaveAttribute("data-radius", "rounded");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.getByTestId("preview-accent")).toContainText("Azul");
  await expect(page.getByTestId("token-border-radius-md")).toHaveText("1.25rem");

  await page.getByTestId("copy-snippet").click();
  await expect(page.getByTestId("copy-status")).toContainText("Snippet copiado al portapapeles.");

  await page.getByTestId("reset-settings").click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("data-accent", "purple");
  await expect(page.locator("html")).toHaveAttribute("data-radius", "standard");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
  await expect(page.getByTestId("preview-accent")).toContainText("Morado");
  await expect(page.getByTestId("token-primary-color")).toHaveText("#9c27b0");
  expect(
    await page.evaluate(() => localStorage.getItem("with-react-md-typescript:lab-settings")),
  ).toBeNull();
});

test("cicla el modo de color desde la cabecera y sigue a prefers-color-scheme", async ({
  page,
}) => {
  await page.goto("/");
  const modeButton = page.getByRole("button", { name: /Cambiar modo de color/ });

  await expect(page.locator("html")).toHaveAttribute("data-mode", "system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await modeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");

  await modeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.emulateMedia({ colorScheme: "dark" });
  await modeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await modeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("respeta prefers-reduced-motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const animationDurationMs = await page.locator(".lab-pulse-dot").evaluate((element) => {
    const duration = getComputedStyle(element).animationDuration;
    return duration.endsWith("ms")
      ? Number.parseFloat(duration)
      : Number.parseFloat(duration) * 1000;
  });
  expect(animationDurationMs).toBeLessThanOrEqual(2);
});

test("en móvil no hay overflow horizontal y la navegación usa un Sheet", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "ReactMD Lab" })).toBeVisible();

  for (const path of ["/", "/componentes", "/laboratorio", "/como-funciona", "/route-1"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow, `overflow horizontal en ${path}`).toBe(false);
  }

  await page.goto("/");
  await page.getByRole("button", { name: "Abrir navegación" }).click();
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await expect(nav).toBeVisible();
  await nav.getByRole("link", { name: "Componentes" }).click();
  await expect(page).toHaveURL(/\/componentes$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Componentes de ReactMD 7" }),
  ).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toHaveCount(0);
});

test("el HTML SSR incluye clases de ReactMD en todas las rutas", async ({ request }) => {
  const routes = [
    ["/", "ReactMD Lab"],
    ["/componentes", "Componentes de ReactMD 7"],
    ["/laboratorio", "Laboratorio de tema"],
    ["/como-funciona", "Cómo funciona ReactMD Lab"],
    ["/route-1", "Ruta 1"],
  ] as const;

  for (const [path, heading] of routes) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect(html, path).toContain("rmd-app-bar");
    expect(html, path).toContain("lab-body");
    expect(html, path).toContain(heading);
    expect(html, path).toContain("with-react-md-typescript:lab-settings");
  }
});

test("muestra la página 404 personalizada y permite volver al inicio", async ({ page }) => {
  const response = await page.goto("/ruta-inexistente");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Página no encontrada" })).toBeVisible();
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "ReactMD Lab" })).toBeVisible();
});

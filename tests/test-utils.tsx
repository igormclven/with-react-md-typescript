import { render, type RenderOptions } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ReactElement } from "react";

import { RootProviders } from "@/components/providers/root-providers";

export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return render(ui, {
    wrapper: ({ children }) => <RootProviders>{children}</RootProviders>,
    ...options,
  });
}

export { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
export { userEvent };
export type { RenderOptions };

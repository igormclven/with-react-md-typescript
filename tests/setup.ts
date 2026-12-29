import "@react-md/core/test-utils/polyfills";
import "@react-md/core/test-utils/vitest/setup";

import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  configurable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  const root = document.documentElement;
  root.className = "";
  root.removeAttribute("style");
  delete root.dataset.mode;
  delete root.dataset.theme;
  delete root.dataset.accent;
  delete root.dataset.radius;
  delete root.dataset.motion;
  document.querySelector('meta[name="color-scheme"]')?.remove();
  Reflect.deleteProperty(navigator, "clipboard");
  Reflect.deleteProperty(document, "execCommand");
  vi.restoreAllMocks();
});

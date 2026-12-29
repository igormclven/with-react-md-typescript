"use client";

import { Navigation } from "@react-md/core/navigation/Navigation";
import { type NavigationItem } from "@react-md/core/navigation/types";
import { useNavigationExpansion } from "@react-md/core/navigation/useNavigationExpansion";
import CodeIcon from "@react-md/material-icons/CodeIcon";
import HomeIcon from "@react-md/material-icons/HomeIcon";
import PaletteIcon from "@react-md/material-icons/PaletteIcon";
import TvIcon from "@react-md/material-icons/TvIcon";
import WidgetsIcon from "@react-md/material-icons/WidgetsIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactElement } from "react";

import { useLabSettings } from "@/components/lab/lab-provider";
import { findAccentOption, findModeOption } from "@/lib/lab-settings";

export const NAV_ITEMS: readonly NavigationItem[] = [
  {
    type: "route",
    href: "/",
    children: "Inicio",
    beforeAddon: <HomeIcon />,
  },
  {
    type: "route",
    href: "/componentes",
    children: "Componentes",
    beforeAddon: <WidgetsIcon />,
  },
  {
    type: "route",
    href: "/laboratorio",
    children: "Laboratorio",
    beforeAddon: <PaletteIcon />,
  },
  {
    type: "route",
    href: "/como-funciona",
    children: "Cómo funciona",
    beforeAddon: <CodeIcon />,
  },
  {
    type: "route",
    href: "/route-1",
    children: "Ruta 1",
    beforeAddon: <TvIcon />,
  },
];

export function MainNavigation(): ReactElement {
  const pathname = usePathname();
  const { settings, resolvedMode } = useLabSettings();
  const { data } = useNavigationExpansion({
    pathname,
    linkComponent: Link,
  });
  const accent = findAccentOption(settings.accent);
  const mode = findModeOption(settings.mode);

  return (
    <nav aria-label="Navegación principal" className="lab-nav">
      <Navigation
        aria-label="Secciones de ReactMD Lab"
        items={NAV_ITEMS}
        data={data}
        className="lab-navigation"
      />
      <p className="lab-nav-note">
        <strong>ReactMD Lab</strong>
        <br />
        Tema <strong>{mode.label.toLowerCase()}</strong> (
        {resolvedMode === "dark" ? "oscuro" : "claro"})
        <br />
        Acento <strong>{accent.label}</strong>
        <br />
        <code>Next.js 16 · React 19 · ReactMD 7</code>
      </p>
    </nav>
  );
}

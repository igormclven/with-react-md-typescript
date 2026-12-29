"use client";

import { AppBarTitle } from "@react-md/core/app-bar/AppBarTitle";
import { Button } from "@react-md/core/button/Button";
import { LayoutAppBar } from "@react-md/core/layout/LayoutAppBar";
import { LayoutNav } from "@react-md/core/layout/LayoutNav";
import { Main } from "@react-md/core/layout/Main";
import { useExpandableLayout } from "@react-md/core/layout/useExpandableLayout";
import { Sheet } from "@react-md/core/sheet/Sheet";
import BrightnessAutoIcon from "@react-md/material-icons/BrightnessAutoIcon";
import DarkModeIcon from "@react-md/material-icons/DarkModeIcon";
import LightModeIcon from "@react-md/material-icons/LightModeIcon";
import { cnb } from "cnbuilder";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactElement, type ReactNode } from "react";

import { useLabSettings } from "@/components/lab/lab-provider";
import { findModeOption, type ModeName } from "@/lib/lab-settings";

import { MainNavigation } from "./main-navigation";
import { SiteFooter } from "./site-footer";

const MODE_CYCLE: readonly ModeName[] = ["light", "dark", "system"];

function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export function SiteLayout({ children }: { children: ReactNode }): ReactElement {
  const pathname = usePathname();
  const { settings, resolvedMode, updateSettings } = useLabSettings();
  const {
    temporary,
    persistent,
    appBarProps,
    expandableNavProps,
    mainProps,
    navToggleProps,
    temporaryNavProps,
  } = useExpandableLayout({ pathname, defaultExpanded: true });

  const currentMode = findModeOption(settings.mode);
  const nextMode = MODE_CYCLE[(MODE_CYCLE.indexOf(settings.mode) + 1) % MODE_CYCLE.length];
  const nextModeLabel = findModeOption(nextMode).label;
  const ModeIcon =
    settings.mode === "light"
      ? LightModeIcon
      : settings.mode === "dark"
        ? DarkModeIcon
        : BrightnessAutoIcon;

  return (
    <>
      <LayoutAppBar {...appBarProps} className={cnb(appBarProps.className, "lab-app-bar")}>
        <Button {...navToggleProps} aria-label="Abrir navegación" />
        <AppBarTitle className="lab-brand-title">
          <Link href="/" className="lab-brand" aria-label="ReactMD Lab, ir al inicio">
            <span className="lab-brand-mark" aria-hidden="true">
              MD
            </span>
            <span className="lab-brand-name">ReactMD Lab</span>
          </Link>
        </AppBarTitle>
        <div className="lab-app-bar-actions">
          <Button
            buttonType="icon"
            theme="clear"
            onClick={() => updateSettings({ mode: nextMode })}
            aria-label={`Cambiar modo de color (actual: ${currentMode.label.toLowerCase()}; siguiente: ${nextModeLabel.toLowerCase()})`}
          >
            <ModeIcon />
          </Button>
          <a
            href="https://github.com/igormclven/with-react-md-typescript"
            target="_blank"
            rel="noreferrer"
            className="lab-appbar-link"
            aria-label="Repositorio en GitHub"
          >
            <GithubMark />
          </a>
        </div>
      </LayoutAppBar>

      {persistent && (
        <LayoutNav {...expandableNavProps} className="lab-nav-panel">
          <MainNavigation />
        </LayoutNav>
      )}
      {temporary && (
        <Sheet {...temporaryNavProps} aria-label="Navegación principal">
          <MainNavigation />
        </Sheet>
      )}

      <Main {...mainProps} className={cnb(mainProps.className, "lab-main")}>
        <div className="lab-main-inner" data-theme-resolved={resolvedMode}>
          {children}
          <SiteFooter />
        </div>
      </Main>
    </>
  );
}

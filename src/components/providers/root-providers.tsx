"use client";

import { CoreProviders } from "@react-md/core/CoreProviders";
import { MenuConfigurationProvider } from "@react-md/core/menu/MenuConfigurationProvider";
import { Snackbar } from "@react-md/core/snackbar/Snackbar";
import { TooltipHoverModeProvider } from "@react-md/core/tooltip/TooltipHoverModeProvider";
import { type ReactNode } from "react";

import { LabProvider } from "@/components/lab/lab-provider";

import { rmdConfig } from "../../rmdConfig";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <CoreProviders {...rmdConfig}>
      <LabProvider>
        <MenuConfigurationProvider renderAsSheet="phone">
          <TooltipHoverModeProvider>
            {children}
            <Snackbar />
          </TooltipHoverModeProvider>
        </MenuConfigurationProvider>
      </LabProvider>
    </CoreProviders>
  );
}

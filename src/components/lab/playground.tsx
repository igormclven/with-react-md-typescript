"use client";

import { type ReactElement } from "react";

import { LabControls } from "@/components/lab/lab-controls";
import { LabPreview } from "@/components/lab/lab-preview";

export function Playground(): ReactElement {
  return (
    <div className="lab-lab-layout" data-testid="playground">
      <LabControls />
      <LabPreview />
    </div>
  );
}

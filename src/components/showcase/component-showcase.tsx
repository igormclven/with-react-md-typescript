"use client";

import { ButtonShowcase } from "./button-showcase";
import { DataShowcase } from "./data-showcase";
import { FormShowcase } from "./form-showcase";
import { OverlaysShowcase } from "./overlays-showcase";
import { SelectionShowcase } from "./selection-showcase";
import { TabsShowcase } from "./tabs-showcase";
import { TreeShowcase } from "./tree-showcase";

export function ComponentShowcase() {
  return (
    <div className="lab-showcase" data-testid="showcase">
      <ButtonShowcase />
      <FormShowcase />
      <SelectionShowcase />
      <TabsShowcase />
      <OverlaysShowcase />
      <DataShowcase />
      <TreeShowcase />
    </div>
  );
}

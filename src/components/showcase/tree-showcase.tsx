"use client";

import { Tree } from "@react-md/core/tree/Tree";
import { type TreeData } from "@react-md/core/tree/types";
import { useTree } from "@react-md/core/tree/useTree";
import DescriptionIcon from "@react-md/material-icons/DescriptionIcon";
import FolderIcon from "@react-md/material-icons/FolderIcon";

import { DemoCard } from "./demo-card";

const PROJECT_TREE: TreeData = {
  src: {
    itemId: "src",
    parentId: null,
    name: "src",
    leftAddon: <FolderIcon />,
  },
  "src/app": {
    itemId: "src/app",
    parentId: "src",
    name: "app",
    leftAddon: <FolderIcon />,
  },
  "src/app/page.tsx": {
    itemId: "src/app/page.tsx",
    parentId: "src/app",
    name: "page.tsx",
    leftAddon: <DescriptionIcon />,
  },
  "src/components": {
    itemId: "src/components",
    parentId: "src",
    name: "components",
    leftAddon: <FolderIcon />,
  },
  "src/components/showcase": {
    itemId: "src/components/showcase",
    parentId: "src/components",
    name: "showcase",
    leftAddon: <FolderIcon />,
  },
  "src/lib": {
    itemId: "src/lib",
    parentId: "src",
    name: "lib",
    leftAddon: <FolderIcon />,
  },
  "src/lib/lab-settings.ts": {
    itemId: "src/lib/lab-settings.ts",
    parentId: "src/lib",
    name: "lab-settings.ts",
    leftAddon: <DescriptionIcon />,
  },
};

export function TreeShowcase() {
  const tree = useTree({
    defaultExpandedIds: ["src", "src/app", "src/components", "src/lib"],
  });

  return (
    <DemoCard
      id="arbol"
      title="Tree"
      subtitle="Árbol accesible con expansión, selección y navegación por teclado."
    >
      <div className="lab-tree-card">
        <Tree {...tree} data={PROJECT_TREE} aria-label="Estructura del proyecto ReactMD Lab" />
      </div>
    </DemoCard>
  );
}

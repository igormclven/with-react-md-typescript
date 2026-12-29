import { type Metadata } from "next";

import { ComponentShowcase } from "@/components/showcase/component-showcase";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Componentes",
};

export default function ComponentsPage() {
  return (
    <div className="lab-page" data-testid="page-componentes">
      <PageHeader
        eyebrow="Galería"
        title="Componentes de ReactMD 7"
        description="Una selección práctica y accesible de componentes de ReactMD con imports profundos, estado local y estilos Material que responden al tema del laboratorio."
      />
      <ComponentShowcase />
    </div>
  );
}

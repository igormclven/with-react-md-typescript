import { type Metadata } from "next";

import { Playground } from "@/components/lab/playground";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Laboratorio",
};

export default function LaboratoryPage() {
  return (
    <div className="lab-page" data-testid="page-laboratorio">
      <PageHeader
        eyebrow="Laboratorio"
        title="Laboratorio de tema"
        description="Prueba el modo claro, oscuro y sistema, cambia el acento y la escala de radio, reduce el movimiento y copia la configuración resultante. Todo se guarda en localStorage y se aplica antes del primer pintado."
      />
      <Playground />
    </div>
  );
}

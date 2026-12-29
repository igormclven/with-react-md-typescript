"use client";

import { Tab } from "@react-md/core/tabs/Tab";
import { TabList } from "@react-md/core/tabs/TabList";
import { useTabs } from "@react-md/core/tabs/useTabs";
import { Slide } from "@react-md/core/transition/Slide";
import { SlideContainer } from "@react-md/core/transition/SlideContainer";
import { Typography } from "@react-md/core/typography/Typography";

import { DemoCard } from "./demo-card";

export function TabsShowcase() {
  const { getTabProps, getTabListProps, getTabPanelProps, getTabPanelsProps } = useTabs();

  return (
    <DemoCard
      id="tabs"
      title="Tabs"
      subtitle="Pestañas con navegación por teclado, indicador activo y paneles con transición."
    >
      <TabList
        {...getTabListProps()}
        activationMode="automatic"
        aria-label="Detalles de ReactMD Lab"
      >
        <Tab {...getTabProps(0)}>Resumen</Tab>
        <Tab {...getTabProps(1)}>Código</Tab>
        <Tab {...getTabProps(2)}>Accesibilidad</Tab>
      </TabList>
      <SlideContainer {...getTabPanelsProps()}>
        <Slide {...getTabPanelProps(0)}>
          <div className="lab-tabs-panel">
            <Typography margin="none">
              <strong>Resumen.</strong> ReactMD Lab combina ReactMD 7, Next.js 16 App Router y Sass
              1.109 para construir una interfaz Material con CSS variables y componentes accesibles.
            </Typography>
          </div>
        </Slide>
        <Slide {...getTabPanelProps(1)}>
          <div className="lab-tabs-panel">
            <Typography margin="none">
              <strong>Código.</strong> Los estilos se generan con{" "}
              <code className="lab-inline-code">@include styles</code> y cada componente se importa
              de forma profunda desde <code className="lab-inline-code">@react-md/core</code>.
            </Typography>
          </div>
        </Slide>
        <Slide {...getTabPanelProps(2)}>
          <div className="lab-tabs-panel">
            <Typography margin="none">
              <strong>Accesibilidad.</strong> Las pestañas usan roles ARIA, navegación con flechas,
              Inicio y Fin, y mantienen el foco en la pestaña activa.
            </Typography>
          </div>
        </Slide>
      </SlideContainer>
    </DemoCard>
  );
}

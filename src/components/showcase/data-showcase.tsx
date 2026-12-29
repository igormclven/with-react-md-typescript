"use client";

import { Avatar } from "@react-md/core/avatar/Avatar";
import { Badge } from "@react-md/core/badge/Badge";
import { Box } from "@react-md/core/box/Box";
import { Card } from "@react-md/core/card/Card";
import { CardContent } from "@react-md/core/card/CardContent";
import { CardHeader } from "@react-md/core/card/CardHeader";
import { CardSubtitle } from "@react-md/core/card/CardSubtitle";
import { CardTitle } from "@react-md/core/card/CardTitle";
import { Chip } from "@react-md/core/chip/Chip";
import { Divider } from "@react-md/core/divider/Divider";
import { ExpansionPanel } from "@react-md/core/expansion-panel/ExpansionPanel";
import { CircularProgress } from "@react-md/core/progress/CircularProgress";
import { LinearProgress } from "@react-md/core/progress/LinearProgress";
import { Table } from "@react-md/core/table/Table";
import { TableBody } from "@react-md/core/table/TableBody";
import { TableCell } from "@react-md/core/table/TableCell";
import { TableHeader } from "@react-md/core/table/TableHeader";
import { TableRow } from "@react-md/core/table/TableRow";
import { Typography } from "@react-md/core/typography/Typography";
import { useState } from "react";

import { DemoCard } from "./demo-card";

const TABLE_ROWS = [
  { component: "Button", packageName: "@react-md/core/button/Button", status: "Estable" },
  { component: "TextField", packageName: "@react-md/core/form/TextField", status: "Estable" },
  {
    component: "Autocomplete",
    packageName: "@react-md/core/autocomplete/Autocomplete",
    status: "Estable",
  },
  { component: "Tree", packageName: "@react-md/core/tree/Tree", status: "Estable" },
] as const;

export function DataShowcase() {
  const [firstOpen, setFirstOpen] = useState(true);
  const [secondOpen, setSecondOpen] = useState(false);

  return (
    <DemoCard
      id="datos"
      title="Datos, tarjetas y progreso"
      subtitle="Card, Avatar, Chip, Badge, ExpansionPanel, Table, Progress y Box responsive."
    >
      <div className="lab-demo-block">
        <h3>Card, Avatar, Chip y Badge</h3>
        <Card className="lab-card">
          <CardHeader
            beforeAddon={
              <Avatar color="purple" aria-hidden="true">
                MD
              </Avatar>
            }
          >
            <CardTitle>Equipo ReactMD Lab</CardTitle>
            <CardSubtitle>Componentes accesibles para Material Design</CardSubtitle>
          </CardHeader>
          <CardContent>
            <Typography type="body-2">
              Combina ReactMD 7 con Next.js 16 y Sass moderno. Los chips y badges comunican el stack
              sin dependencias externas de iconos.
            </Typography>
            <Divider />
            <div className="lab-pill-row">
              <Chip noninteractive theme="outline">
                <Badge theme="primary" style={{ position: "static" }}>
                  7
                </Badge>{" "}
                ReactMD
              </Chip>
              <Chip noninteractive theme="outline">
                <Badge theme="secondary" style={{ position: "static" }}>
                  16
                </Badge>{" "}
                Next.js
              </Chip>
              <Chip noninteractive theme="solid">
                <Badge theme="clear" style={{ position: "static" }}>
                  19
                </Badge>{" "}
                React
              </Chip>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lab-demo-block">
        <h3>ExpansionPanel</h3>
        <ExpansionPanel
          className="lab-expansion-panel"
          expanded={firstOpen}
          onExpandClick={() => setFirstOpen((value) => !value)}
          headerChildren="¿Cómo se genera el CSS de ReactMD?"
        >
          <Typography type="body-2">
            Sass compila los mixins de ReactMD en{" "}
            <code className="lab-inline-code">layout.scss</code>. El resultado son clases{" "}
            <code className="lab-inline-code">rmd-*</code> y variables CSS que se conmutan con{" "}
            <code className="lab-inline-code">data-theme</code>.
          </Typography>
        </ExpansionPanel>
        <ExpansionPanel
          className="lab-expansion-panel"
          expanded={secondOpen}
          onExpandClick={() => setSecondOpen((value) => !value)}
          headerChildren="¿Se puede cambiar el tema sin recargar?"
        >
          <Typography type="body-2">
            Sí. El laboratorio cambia variables como{" "}
            <code className="lab-inline-code">--rmd-primary-color</code> y{" "}
            <code className="lab-inline-code">--rmd-border-radius-md</code> directamente en el
            elemento raíz y el navegador recalcula los estilos al instante.
          </Typography>
        </ExpansionPanel>
      </div>

      <div className="lab-demo-block">
        <h3>Table</h3>
        <div className="lab-table-wrap">
          <Table>
            <Typography type="caption">Componentes de ReactMD usados en la galería</Typography>
            <TableHeader>
              <TableRow>
                <TableCell>Componente</TableCell>
                <TableCell>Import profundo</TableCell>
                <TableCell>Estado</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TABLE_ROWS.map((row) => (
                <TableRow key={row.component}>
                  <TableCell>{row.component}</TableCell>
                  <TableCell>
                    <code className="lab-inline-code">{row.packageName}</code>
                  </TableCell>
                  <TableCell>
                    <Chip noninteractive theme="outline">
                      {row.status}
                    </Chip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="lab-demo-block">
        <h3>Progress y Box responsive</h3>
        <div className="lab-progress-grid">
          <div className="lab-progress-item">
            <Typography type="subtitle-2" margin="none">
              LinearProgress · 68%
            </Typography>
            <LinearProgress aria-label="Progreso lineal de ejemplo" value={68} />
          </div>
          <div className="lab-progress-item">
            <div className="lab-card-title-row">
              <Typography type="subtitle-2" margin="none">
                CircularProgress · 42%
              </Typography>
              <CircularProgress aria-label="Progreso circular de ejemplo" value={42} />
            </div>
          </div>
        </div>
        <Box grid className="lab-box-demo">
          <div>
            <strong>Box grid</strong>
            <br />
            Se adapta al ancho disponible.
          </div>
          <div>
            <strong>Responsive</strong>
            <br />
            Sin media queries manuales.
          </div>
          <div>
            <strong>ReactMD</strong>
            <br />
            Utilidades de layout.
          </div>
        </Box>
      </div>
    </DemoCard>
  );
}

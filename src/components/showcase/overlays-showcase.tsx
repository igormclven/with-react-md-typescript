"use client";

import { Button } from "@react-md/core/button/Button";
import { TooltippedButton } from "@react-md/core/button/TooltippedButton";
import { Dialog } from "@react-md/core/dialog/Dialog";
import { DialogContent } from "@react-md/core/dialog/DialogContent";
import { DialogFooter } from "@react-md/core/dialog/DialogFooter";
import { DialogHeader } from "@react-md/core/dialog/DialogHeader";
import { DialogTitle } from "@react-md/core/dialog/DialogTitle";
import { DropdownMenu } from "@react-md/core/menu/DropdownMenu";
import { MenuItem } from "@react-md/core/menu/MenuItem";
import { addToast } from "@react-md/core/snackbar/ToastManager";
import { Typography } from "@react-md/core/typography/Typography";
import MoreVertIcon from "@react-md/material-icons/MoreVertIcon";
import NotificationsIcon from "@react-md/material-icons/NotificationsIcon";
import StarIcon from "@react-md/material-icons/StarIcon";
import { useEffect, useId, useRef, useState } from "react";

import { DemoCard } from "./demo-card";

export function OverlaysShowcase() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [menuChoice, setMenuChoice] = useState("Sin seleccionar");
  const titleId = useId();
  const descriptionId = useId();
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (dialogOpen) {
      confirmButtonRef.current?.focus();
    }
  }, [dialogOpen]);

  return (
    <DemoCard
      id="overlays"
      title="Overlays y feedback"
      subtitle="Dialog, DropdownMenu, Tooltip y Snackbar con portal y gestión de foco."
    >
      <div className="lab-demo-block">
        <h3>Dialog</h3>
        <p>
          Se abre en un portal, bloquea el scroll y se cierra con Escape o con los botones del pie.
        </p>
        <div className="lab-demo-row">
          <Button theme="primary" themeType="contained" onClick={() => setDialogOpen(true)}>
            Abrir diálogo
          </Button>
          <Dialog
            visible={dialogOpen}
            onRequestClose={() => setDialogOpen(false)}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            modal
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.stopPropagation();
                setDialogOpen(false);
              }
            }}
          >
            <DialogHeader>
              <DialogTitle id={titleId}>Diálogo de ReactMD</DialogTitle>
            </DialogHeader>
            <DialogContent>
              <Typography id={descriptionId} margin="none">
                Este diálogo usa DialogHeader, DialogContent y DialogFooter de ReactMD 7. El foco se
                mueve al interior y vuelve al botón que lo abrió al cerrar.
              </Typography>
            </DialogContent>
            <DialogFooter>
              <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
              <Button
                ref={confirmButtonRef}
                theme="primary"
                themeType="contained"
                onClick={() => setDialogOpen(false)}
              >
                Entendido
              </Button>
            </DialogFooter>
          </Dialog>
        </div>
      </div>

      <div className="lab-demo-block">
        <h3>DropdownMenu y Tooltip</h3>
        <div className="lab-demo-row">
          <DropdownMenu
            buttonChildren="Acciones"
            theme="primary"
            themeType="outline"
            aria-label="Abrir menú de acciones"
          >
            <MenuItem onClick={() => setMenuChoice("Copiar enlace")}>Copiar enlace</MenuItem>
            <MenuItem onClick={() => setMenuChoice("Exportar tokens")}>Exportar tokens</MenuItem>
            <MenuItem onClick={() => setMenuChoice("Reiniciar tema")}>Reiniciar tema</MenuItem>
          </DropdownMenu>
          <TooltippedButton
            tooltip="Este tooltip aparece al enfocar o pasar el cursor y se anuncia con aria-describedby"
            aria-label="Ayuda sobre tooltips"
            theme="primary"
            themeType="outline"
          >
            <StarIcon />
          </TooltippedButton>
          <Typography
            type="body-2"
            className="lab-muted"
            data-testid="menu-status"
            aria-live="polite"
          >
            Última acción: <strong>{menuChoice}</strong>
          </Typography>
        </div>
      </div>

      <div className="lab-demo-block">
        <h3>Snackbar</h3>
        <div className="lab-demo-row">
          <Button
            theme="secondary"
            themeType="contained"
            onClick={() =>
              addToast({
                children: "Cambios guardados en el laboratorio",
                closeButton: true,
              })
            }
          >
            <NotificationsIcon /> Mostrar notificación
          </Button>
          <Button
            theme="primary"
            themeType="flat"
            onClick={() => {
              addToast({ children: "¡Hola desde ReactMD!", closeButton: true });
            }}
          >
            <MoreVertIcon /> Otro toast
          </Button>
        </div>
      </div>
    </DemoCard>
  );
}

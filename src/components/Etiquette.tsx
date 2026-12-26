import type { ReactNode } from "react";
import { classes } from "@/lib/classes";
import { CLASSES_TON, type Ton } from "./ton";

/** Petit libellé de statut : <Etiquette ton="succes">Validée</Etiquette>. */
export function Etiquette({ ton = "neutre", children }: { ton?: Ton; children: ReactNode }) {
  return (
    <span
      className={classes(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-medium whitespace-nowrap",
        CLASSES_TON[ton]
      )}
    >
      {children}
    </span>
  );
}

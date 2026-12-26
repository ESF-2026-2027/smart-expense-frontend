import type { ReactNode } from "react";
import { classes } from "@/lib/classes";
import { CLASSES_TON, type Ton } from "./ton";

/** Message permanent dans la page. Pour un message qui disparaît, voir useAvis (@/stores/avis). */
export function Message({ ton = "info", children }: { ton?: Ton; children: ReactNode }) {
  return (
    <div
      role={ton === "erreur" ? "alert" : "status"}
      className={classes("rounded-lg px-4 py-3", CLASSES_TON[ton])}
    >
      {children}
    </div>
  );
}

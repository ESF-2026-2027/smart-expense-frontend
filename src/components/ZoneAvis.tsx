"use client";

import { useEffect } from "react";
import { classes } from "@/lib/classes";
import { useAvis, type Avis } from "@/stores/avis";
import { CLASSES_TON } from "./ton";

const DUREE_MS = 5000;

/** Affiche les avis de useAvis. Montée une seule fois, dans app/providers.tsx. */
export function ZoneAvis() {
  const avis = useAvis(etat => etat.avis);
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2"
    >
      {avis.map(un => (
        <UnAvis key={un.id} avis={un} />
      ))}
    </div>
  );
}

function UnAvis({ avis: { id, ton, texte } }: { avis: Avis }) {
  const retirer = useAvis(etat => etat.retirer);

  // Une erreur reste affichée jusqu'à ce que l'utilisateur la ferme.
  useEffect(() => {
    if (ton === "erreur") return;
    const minuterie = setTimeout(() => retirer(id), DUREE_MS);
    return () => clearTimeout(minuterie);
  }, [id, ton, retirer]);

  return (
    <div
      className={classes(
        "pointer-events-auto flex max-w-md items-start gap-3 rounded-lg border border-current px-4 py-3 shadow-lg",
        CLASSES_TON[ton]
      )}
    >
      <p>{texte}</p>
      <button type="button" aria-label="Fermer" className="cursor-pointer font-bold" onClick={() => retirer(id)}>
        ✕
      </button>
    </div>
  );
}

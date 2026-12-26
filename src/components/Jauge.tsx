import { classes } from "@/lib/classes";

const SEUIL_ATTENTION = 0.8;

function niveau(part: number) {
  if (part > 1) return { barre: "bg-erreur", texte: "text-erreur", mention: "dépassé" };
  if (part >= SEUIL_ATTENTION) {
    return { barre: "bg-attention-vif", texte: "text-attention", mention: "proche de la limite" };
  }
  return { barre: "bg-succes", texte: "text-discret", mention: null };
}

/**
 * Part consommée d'un total, avec les seuils de 80 % et 100 % des budgets.
 * À 100 % pile, le total est épuisé mais pas dépassé.
 */
export function Jauge({ libelle, valeur, total }: { libelle: string; valeur: number; total: number }) {
  const part = total > 0 ? valeur / total : valeur > 0 ? Infinity : 0;
  const { barre, texte, mention } = niveau(part);
  // Arrondi vers le seuil franchi : ni 99,6 % ni 100,4 % ne s'affichent « 100 % ».
  const pourcentage = Number.isFinite(part)
    ? `${part > 1 ? Math.ceil(part * 100) : Math.floor(part * 100)} %`
    : null;
  const resume = [pourcentage, mention].filter(Boolean).join(", ");
  const largeur = Math.min(1, part) * 100;
  return (
    <div>
      <div className="mb-1.5 flex flex-wrap justify-between gap-x-3">
        <span>{libelle}</span>
        <span className={classes("font-medium", texte)}>{resume}</span>
      </div>
      <div
        role="meter"
        aria-label={libelle}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.floor(largeur)}
        aria-valuetext={resume}
        className="h-2.5 overflow-hidden rounded-full bg-bordure"
      >
        <div className={classes("h-full rounded-full", barre)} style={{ width: `${largeur}%` }} />
      </div>
    </div>
  );
}

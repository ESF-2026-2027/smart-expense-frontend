import type { ReactNode } from "react";

/** Liste sans contenu : dire pourquoi, et proposer l'action suivante. */
export function EtatVide({
  titre,
  description,
  action
}: {
  titre: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-contour px-4 py-10 text-center">
      <p className="font-semibold">{titre}</p>
      {description && <p className="max-w-prose text-discret">{description}</p>}
      {action}
    </div>
  );
}

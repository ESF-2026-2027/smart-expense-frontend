import { useId, type ReactNode } from "react";

type CarteProps = {
  titre?: string;
  /** Boutons ou liens affichés à droite du titre. */
  actions?: ReactNode;
  children: ReactNode;
};

export function Carte({ titre, actions, children }: CarteProps) {
  const idTitre = useId();
  return (
    <section
      aria-labelledby={titre ? idTitre : undefined}
      className="rounded-2xl border border-bordure bg-surface p-4 shadow-sm shadow-marque/5 sm:p-6"
    >
      {(titre || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {titre && (
            <h2 id={idTitre} className="text-lg font-semibold">
              {titre}
            </h2>
          )}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

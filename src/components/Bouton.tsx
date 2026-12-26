import type { ComponentProps } from "react";
import { classes } from "@/lib/classes";

type Variante = "principal" | "secondaire" | "danger";

const VARIANTES: Record<Variante, string> = {
  principal: "bg-marque text-white hover:bg-marque-fonce",
  secondaire: "border border-contour bg-surface text-marque-fonce hover:bg-marque-clair",
  danger: "bg-erreur text-white hover:brightness-90"
};

/** Apparence d'un bouton, pour un lien : <Link className={classesBouton()} href="/budgets">. */
export function classesBouton(variante: Variante = "principal"): string {
  return classes(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-semibold",
    "cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTES[variante]
  );
}

type BoutonProps = ComponentProps<"button"> & {
  variante?: Variante;
  /** Action en cours : le bouton est désactivé, ce qui évite un double envoi. */
  enCours?: boolean;
};

export function Bouton({
  variante,
  enCours = false,
  type = "button",
  disabled,
  className,
  children,
  ...props
}: BoutonProps) {
  return (
    <button
      type={type}
      disabled={disabled || enCours}
      aria-busy={enCours || undefined}
      className={classes(classesBouton(variante), className)}
      {...props}
    >
      {enCours && (
        <span
          aria-hidden
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      {children}
    </button>
  );
}

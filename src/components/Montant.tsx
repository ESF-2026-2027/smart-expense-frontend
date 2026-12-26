import { formaterMontant } from "@/lib/montant";

/** Montant en FCFA, sans retour à la ligne et avec des chiffres alignés dans les tableaux. */
export function Montant({ valeur }: { valeur: number }) {
  return <span className="whitespace-nowrap tabular-nums">{formaterMontant(valeur)}</span>;
}

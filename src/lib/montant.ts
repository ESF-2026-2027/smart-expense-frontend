/**
 * Montants en FCFA (P7).
 *
 * Le backend les garde en numeric(14,2) : 12 chiffres avant la virgule, 2 après. Les calculs
 * (consommé, engagé, reste) se font dans le backend, jamais ici.
 */

const ENTIER = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const CENTIMES = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const SAISIE_VALIDE = /^\d{1,12}([.,]\d{1,2})?$/;

/** 1250000 → « 1 250 000 FCFA ». Les centimes n'apparaissent que s'il y en a. */
export function formaterMontant(montant: number): string {
  const format = Number.isInteger(montant) ? ENTIER : CENTIMES;
  return `${format.format(montant)}\u00a0FCFA`;
}

/**
 * Lit un montant tapé par l'utilisateur : « 12 500 », « 12500,50 » ou « 12500.5 ».
 * Renvoie null si la saisie n'est pas un montant strictement positif acceptable par le backend.
 */
export function lireMontant(saisie: string): number | null {
  const texte = saisie.replace(/\s/g, "");
  if (!SAISIE_VALIDE.test(texte)) return null;
  const montant = Number(texte.replace(",", "."));
  return montant > 0 ? montant : null;
}

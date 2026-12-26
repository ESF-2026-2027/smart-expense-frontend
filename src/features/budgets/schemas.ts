import { z } from "zod";
import { lireMontant } from "@/lib/montant";

export const STATUTS = ["PREVUE", "REALISEE", "ANNULEE"] as const;
export type StatutPrevision = (typeof STATUTS)[number];

/** Réponses du backend. À remplacer par les types générés de src/lib/api (P8) quand ils existent. */
export const situationSchema = z.object({
  categorie: z.string(),
  debut: z.string(),
  fin: z.string(),
  alloue: z.number(),
  consomme: z.number(),
  engage: z.number(),
  prevu: z.number(),
  resteDisponible: z.number(),
  resteAEngager: z.number()
});
export type Situation = z.infer<typeof situationSchema>;

export const previsionSchema = z.object({
  id: z.string(),
  categorie: z.string(),
  libelle: z.string(),
  montant: z.number(),
  datePrevue: z.string(),
  statut: z.enum(STATUTS)
});
export type Prevision = z.infer<typeof previsionSchema>;

const texte = (obligatoire: string, maximum: number) =>
  z.string().trim().min(1, obligatoire).max(maximum, `${maximum} caractères au plus.`);

/** Saisie du formulaire. Le backend revérifie tout, et lui seul juge si la date est passée. */
export const saisiePrevisionSchema = z.object({
  libelle: texte("Indiquez la dépense prévue.", 200),
  categorie: texte("Indiquez la catégorie.", 100),
  montant: z.string().transform((saisie, ctx) => {
    const montant = lireMontant(saisie);
    if (montant !== null) return montant;
    ctx.addIssue({ code: "custom", message: "Indiquez un montant positif, par exemple 12 500." });
    return z.NEVER;
  }),
  datePrevue: z.string().min(1, "Indiquez la date prévue.")
});
export type SaisiePrevision = z.output<typeof saisiePrevisionSchema>;

/** Sens d'un message ou d'une étiquette. La couleur ne suffit jamais : le texte doit le dire aussi. */
export type Ton = "neutre" | "info" | "succes" | "attention" | "erreur";

export const CLASSES_TON: Record<Ton, string> = {
  neutre: "bg-marque-clair text-marque-fonce",
  info: "bg-info-clair text-info",
  succes: "bg-succes-clair text-succes",
  attention: "bg-attention-clair text-attention",
  erreur: "bg-erreur-clair text-erreur"
};

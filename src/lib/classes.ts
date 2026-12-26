/** Assemble des classes CSS en ignorant les valeurs vides : classes("p-4", actif && "font-bold"). */
export function classes(...valeurs: (string | false | null | undefined)[]): string {
  return valeurs.filter(Boolean).join(" ");
}

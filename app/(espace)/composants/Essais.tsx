"use client";

import { useState, type FormEvent } from "react";
import { Bouton, Champ, ChampListe, ChampMontant, ChampTexte } from "@/components";
import { formaterMontant, lireMontant } from "@/lib/montant";
import { useAvis } from "@/stores/avis";

export function Essais() {
  const ajouterAvis = useAvis(etat => etat.ajouter);
  const [erreur, setErreur] = useState<string>();

  function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const montant = lireMontant(String(new FormData(evenement.currentTarget).get("montant")));
    if (montant === null) {
      setErreur("Entrez un montant positif, par exemple 12 500.");
      return;
    }
    setErreur(undefined);
    ajouterAvis("succes", `Montant lu : ${formaterMontant(montant)}`);
  }

  return (
    <form onSubmit={envoyer} className="flex flex-col gap-4" noValidate>
      <Champ name="libelle" libelle="Libellé" aide="Visible par le valideur." />
      <ChampMontant name="montant" libelle="Montant" erreur={erreur} />
      <ChampListe name="categorie" libelle="Catégorie">
        <option>Déplacements</option>
        <option>Logistique</option>
      </ChampListe>
      <ChampTexte name="motif" libelle="Motif" rows={2} />
      <div className="flex flex-wrap gap-3">
        <Bouton type="submit">Envoyer</Bouton>
        <Bouton variante="secondaire" onClick={() => ajouterAvis("erreur", "Envoi impossible.")}>
          Simuler une erreur
        </Bouton>
      </div>
    </form>
  );
}

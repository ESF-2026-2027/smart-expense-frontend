"use client";

import { useId, useState, type FormEvent } from "react";
import { Bouton, Carte, Champ, ChampMontant, Message } from "@/components";
import { useAvis } from "@/stores/avis";
import { useEnregistrerPrevision, useSituations } from "../api";
import { aujourdhui } from "../dates";
import { saisiePrevisionSchema, type Prevision } from "../schemas";

type Erreurs = Partial<Record<keyof typeof saisiePrevisionSchema.shape, string>>;

/** Création, ou modification si une prévision est donnée. */
export function FormulairePrevision({
  prevision,
  onFermer
}: {
  prevision?: Prevision;
  onFermer: () => void;
}) {
  const idCategories = useId();
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const ajouterAvis = useAvis(etat => etat.ajouter);
  const situations = useSituations();
  const enregistrer = useEnregistrerPrevision(prevision?.id);

  function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const formulaire = evenement.currentTarget;
    const saisie = saisiePrevisionSchema.safeParse(Object.fromEntries(new FormData(formulaire)));
    if (!saisie.success) {
      const nouvelles: Erreurs = {};
      for (const { path, message } of saisie.error.issues) {
        nouvelles[path[0] as keyof Erreurs] ??= message;
      }
      setErreurs(nouvelles);
      const premier = Array.from(formulaire.elements).find(
        element => element instanceof HTMLInputElement && element.name in nouvelles
      );
      (premier as HTMLInputElement | undefined)?.focus();
      return;
    }
    setErreurs({});
    enregistrer.mutate(saisie.data, {
      onSuccess: () => {
        ajouterAvis("succes", prevision ? "Prévision modifiée" : "Prévision enregistrée");
        onFermer();
      }
    });
  }

  return (
    <Carte titre={prevision ? `Modifier « ${prevision.libelle} »` : "Nouvelle prévision"}>
      <form noValidate onSubmit={envoyer} className="flex flex-col gap-5">
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Champ
            autoFocus
            name="libelle"
            libelle="Dépense prévue"
            defaultValue={prevision?.libelle}
            maxLength={200}
            erreur={erreurs.libelle}
          />
          <Champ
            name="categorie"
            libelle="Catégorie"
            list={idCategories}
            defaultValue={prevision?.categorie}
            maxLength={100}
            autoComplete="off"
            aide="Le même nom que le budget concerné."
            erreur={erreurs.categorie}
          />
          <datalist id={idCategories}>
            {situations.data?.map(({ categorie }) => <option key={categorie} value={categorie} />)}
          </datalist>
          <ChampMontant
            name="montant"
            libelle="Montant"
            defaultValue={prevision && String(prevision.montant).replace(".", ",")}
            erreur={erreurs.montant}
          />
          <Champ
            name="datePrevue"
            type="date"
            libelle="Date prévue"
            min={aujourdhui()}
            defaultValue={prevision?.datePrevue}
            erreur={erreurs.datePrevue}
          />
        </div>
        {enregistrer.error && <Message ton="erreur">{enregistrer.error.message}</Message>}
        <div className="flex flex-wrap gap-3">
          <Bouton type="submit" enCours={enregistrer.isPending}>
            Enregistrer
          </Bouton>
          <Bouton variante="secondaire" disabled={enregistrer.isPending} onClick={onFermer}>
            Fermer
          </Bouton>
        </div>
      </form>
    </Carte>
  );
}

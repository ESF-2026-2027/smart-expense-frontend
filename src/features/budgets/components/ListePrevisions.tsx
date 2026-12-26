"use client";

import { useState } from "react";
import {
  Bouton,
  ChampListe,
  Chargement,
  EtatVide,
  Etiquette,
  Message,
  Montant,
  type Ton
} from "@/components";
import { useAvis } from "@/stores/avis";
import { useAnnulerPrevision, usePrevisions } from "../api";
import { aujourdhui, formaterDate } from "../dates";
import { STATUTS, type Prevision, type StatutPrevision } from "../schemas";
import { FormulairePrevision } from "./FormulairePrevision";

const LIBELLES: Record<StatutPrevision, { texte: string; ton: Ton }> = {
  PREVUE: { texte: "Prévue", ton: "info" },
  REALISEE: { texte: "Réalisée", ton: "succes" },
  ANNULEE: { texte: "Annulée", ton: "neutre" }
};

/** Dépenses prévisionnelles (S7) : liste, création, modification et annulation. */
export function ListePrevisions() {
  const [statut, setStatut] = useState<StatutPrevision | null>("PREVUE");
  /** Formulaire ouvert : « nouvelle », une prévision à modifier, ou aucun. */
  const [formulaire, setFormulaire] = useState<"nouvelle" | Prevision | null>(null);
  const requete = usePrevisions(statut);
  const previsions = requete.data?.pages.flat() ?? [];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <ChampListe
          libelle="Afficher"
          value={statut ?? ""}
          onChange={e => setStatut(STATUTS.find(s => s === e.target.value) ?? null)}
        >
          <option value="PREVUE">Prévues</option>
          <option value="REALISEE">Réalisées</option>
          <option value="ANNULEE">Annulées</option>
          <option value="">Toutes</option>
        </ChampListe>
        <Bouton onClick={() => setFormulaire("nouvelle")}>Nouvelle prévision</Bouton>
      </div>

      {formulaire && (
        <FormulairePrevision
          key={formulaire === "nouvelle" ? formulaire : formulaire.id}
          prevision={formulaire === "nouvelle" ? undefined : formulaire}
          onFermer={() => setFormulaire(null)}
        />
      )}

      {requete.isPending && <Chargement libelle="Chargement des prévisions…" />}
      {requete.error && (
        <div className="flex flex-col items-start gap-4">
          <Message ton="erreur">{requete.error.message}</Message>
          <Bouton
            variante="secondaire"
            enCours={requete.isFetching}
            onClick={() => requete.refetch()}
          >
            Réessayer
          </Bouton>
        </div>
      )}
      {requete.isSuccess && previsions.length === 0 && (
        <EtatVide
          titre="Aucune prévision à afficher"
          description="Une dépense prévue réserve sa part du budget avant d'être faite."
        />
      )}
      {previsions.length > 0 && (
        <ul className="flex flex-col gap-3">
          {previsions.map(prevision => (
            <LignePrevision
              key={prevision.id}
              prevision={prevision}
              onModifier={() => setFormulaire(prevision)}
              onAnnulee={() =>
                setFormulaire(ouvert =>
                  ouvert !== "nouvelle" && ouvert?.id === prevision.id ? null : ouvert
                )
              }
            />
          ))}
        </ul>
      )}
      {requete.hasNextPage && (
        <Bouton
          variante="secondaire"
          className="self-center"
          enCours={requete.isFetchingNextPage}
          onClick={() => requete.fetchNextPage()}
        >
          Afficher la suite
        </Bouton>
      )}
    </div>
  );
}

function LignePrevision({
  prevision,
  onModifier,
  onAnnulee
}: {
  prevision: Prevision;
  onModifier: () => void;
  onAnnulee: () => void;
}) {
  const [confirmation, setConfirmation] = useState(false);
  const ajouterAvis = useAvis(etat => etat.ajouter);
  const annuler = useAnnulerPrevision();
  const { libelle, categorie, datePrevue, montant, statut } = prevision;
  const enRetard = statut === "PREVUE" && datePrevue < aujourdhui();

  function confirmer() {
    // mutateAsync et non les rappels de mutate : la ligne peut disparaître avant la réponse.
    annuler.mutateAsync(prevision.id).then(
      () => {
        ajouterAvis("succes", `« ${libelle} » est annulée`);
        onAnnulee();
      },
      (erreur: Error) => {
        ajouterAvis("erreur", erreur.message);
        setConfirmation(false);
      }
    );
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-bordure bg-surface p-4">
      <div className="min-w-0 grow basis-56">
        <p className="font-semibold wrap-anywhere">{libelle}</p>
        <p className="text-sm text-discret wrap-anywhere">
          {categorie}, le {formaterDate(datePrevue)}
        </p>
      </div>
      <Etiquette ton={enRetard ? "attention" : LIBELLES[statut].ton}>
        {enRetard ? "Date passée" : LIBELLES[statut].texte}
      </Etiquette>
      <p className="font-semibold">
        <Montant valeur={montant} />
      </p>
      {statut === "PREVUE" &&
        (confirmation ? (
          // Clés distinctes : sinon React transforme « Annuler » en « Oui, annuler » sous le curseur.
          <div
            key="confirmation"
            role="group"
            aria-label={`Annuler définitivement « ${libelle} » ?`}
            className="flex flex-wrap items-center gap-3"
          >
            <span>Annuler définitivement ?</span>
            <Bouton variante="danger" enCours={annuler.isPending} onClick={confirmer}>
              Oui, annuler
            </Bouton>
            <Bouton
              autoFocus
              variante="secondaire"
              disabled={annuler.isPending}
              onClick={() => setConfirmation(false)}
            >
              Non
            </Bouton>
          </div>
        ) : (
          <div key="actions" className="flex gap-3">
            <Bouton variante="secondaire" aria-label={`Modifier « ${libelle} »`} onClick={onModifier}>
              Modifier
            </Bouton>
            <Bouton
              variante="secondaire"
              aria-label={`Annuler « ${libelle} »`}
              onClick={() => setConfirmation(true)}
            >
              Annuler
            </Bouton>
          </div>
        ))}
    </li>
  );
}

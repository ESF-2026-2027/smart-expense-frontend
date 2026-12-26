"use client";

import { Bouton, Carte, Chargement, EtatVide, Jauge, Message, Montant } from "@/components";
import { classes } from "@/lib/classes";
import { useSituations } from "../api";
import { formaterDate } from "../dates";
import type { Situation } from "../schemas";

/** Écran de situation (UC-29, UC-32). Tous les montants viennent du backend. */
export function SituationBudgets() {
  const { data, error, isPending, isFetching, refetch } = useSituations();

  if (isPending) return <Chargement libelle="Chargement des budgets…" />;
  if (error) {
    return (
      <div className="flex flex-col items-start gap-4">
        <Message ton="erreur">{error.message}</Message>
        <Bouton variante="secondaire" enCours={isFetching} onClick={() => refetch()}>
          Réessayer
        </Bouton>
      </div>
    );
  }
  if (data.length === 0) {
    return (
      <EtatVide
        titre="Aucun budget en cours"
        description="La situation s'affichera ici dès qu'un budget couvrira la date du jour."
      />
    );
  }
  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {data.map(situation => (
        <li key={situation.categorie}>
          <CarteSituation situation={situation} />
        </li>
      ))}
    </ul>
  );
}

function CarteSituation({ situation }: { situation: Situation }) {
  const { alloue, consomme, engage, prevu, resteDisponible, resteAEngager } = situation;
  return (
    <Carte titre={situation.categorie}>
      <p className="-mt-3 mb-5 text-sm text-discret">
        Du {formaterDate(situation.debut)} au {formaterDate(situation.fin)}
      </p>
      <div className="flex flex-col gap-4">
        <Jauge libelle="Déjà dépensé" valeur={consomme} total={alloue} />
        <Jauge libelle="Avec l'engagé et le prévu" valeur={alloue - resteAEngager} total={alloue} />
      </div>
      <dl className="mt-5">
        <Ligne terme="Budget alloué" valeur={alloue} />
        <Ligne terme="Consommé" detail="dépenses validées" valeur={consomme} />
        <Ligne terme="Engagé" detail="dépenses à valider" valeur={engage} />
        <Ligne terme="Prévu" detail="dépenses prévisionnelles" valeur={prevu} />
        <Ligne terme="Reste disponible" detail="alloué moins consommé" valeur={resteDisponible} fort />
        <Ligne terme="Reste à engager" detail="tout déduit" valeur={resteAEngager} fort />
      </dl>
    </Carte>
  );
}

function Ligne({
  terme,
  detail,
  valeur,
  fort
}: {
  terme: string;
  detail?: string;
  valeur: number;
  fort?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-bordure py-2">
      <dt className={classes(fort && "font-semibold")}>
        {terme}
        {detail && <span className="text-sm font-normal text-discret"> ({detail})</span>}
      </dt>
      <dd className={classes("ml-auto", fort && "font-semibold", valeur < 0 && "text-erreur")}>
        <Montant valeur={valeur} />
      </dd>
    </div>
  );
}

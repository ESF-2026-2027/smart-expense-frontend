import { notFound } from "next/navigation";
import {
  Bouton,
  Carte,
  Chargement,
  EtatVide,
  Etiquette,
  Jauge,
  Message,
  Montant
} from "@/components";
import { Essais } from "./Essais";

/** Catalogue des composants communs (P7), pour l'équipe : /depenses/composants, en développement. */
export default function ComposantsPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main>
      <header className="border-b-4 border-accent bg-linear-to-r from-nuit to-marque px-4 py-8 text-white sm:px-8">
        <h1 className="text-3xl font-bold">Composants SmartExpense</h1>
        <p className="mt-2">
          À importer depuis <code>@/components</code>.
        </p>
      </header>
      <div className="mx-auto grid max-w-6xl gap-6 p-4 sm:p-8 lg:grid-cols-2">
        <Carte titre="Bouton">
          <div className="flex flex-wrap gap-3">
            <Bouton>Principal</Bouton>
            <Bouton variante="secondaire">Secondaire</Bouton>
            <Bouton variante="danger">Supprimer</Bouton>
            <Bouton enCours>Envoi…</Bouton>
            <Bouton disabled>Désactivé</Bouton>
          </div>
        </Carte>

        <Carte titre="Etiquette">
          <div className="flex flex-wrap gap-3">
            <Etiquette>Brouillon</Etiquette>
            <Etiquette ton="info">Soumise</Etiquette>
            <Etiquette ton="succes">Validée</Etiquette>
            <Etiquette ton="attention">À compléter</Etiquette>
            <Etiquette ton="erreur">Rejetée</Etiquette>
          </div>
        </Carte>

        <Carte titre="Jauge et Montant" actions={<Bouton variante="secondaire">Modifier</Bouton>}>
          <div className="flex flex-col gap-5">
            <Jauge libelle="Logistique" valeur={120000} total={400000} />
            <Jauge libelle="Marketing" valeur={425000} total={500000} />
            <Jauge libelle="Déplacements" valeur={260000} total={200000} />
            <p>
              Reste disponible : <Montant valeur={1250000} />
            </p>
          </div>
        </Carte>

        <Carte titre="Champs et avis">
          <Essais />
        </Carte>

        <Carte titre="Message">
          <div className="flex flex-col gap-3">
            <Message>Les dépenses de décembre sont closes le 31.</Message>
            <Message ton="succes">Budget enregistré.</Message>
            <Message ton="attention">Le budget Marketing a atteint 85 %.</Message>
            <Message ton="erreur">Impossible de joindre le serveur. Réessayez.</Message>
          </div>
        </Carte>

        <Carte titre="EtatVide et Chargement">
          <EtatVide
            titre="Aucune dépense"
            description="Vos dépenses apparaîtront ici."
            action={<Bouton>Nouvelle dépense</Bouton>}
          />
          <Chargement />
        </Carte>
      </div>
    </main>
  );
}

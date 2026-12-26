import { create } from "zustand";
import type { Ton } from "@/components/ton";

/**
 * Avis éphémères affichés après une action : « Dépense enregistrée » (P7).
 * À ne pas confondre avec les notifications du module S9, qui viennent du backend.
 *
 * Ce magasin ne contient que de l'état d'interface : les données du backend restent dans
 * TanStack Query. Ne l'appeler que depuis un gestionnaire d'événement ou un effet, jamais pendant
 * le rendu : sur le serveur, il serait partagé entre tous les utilisateurs.
 */
export type Avis = { id: number; ton: Ton; texte: string };

type EtatAvis = {
  avis: Avis[];
  ajouter: (ton: Ton, texte: string) => void;
  retirer: (id: number) => void;
};

let prochainId = 1;

export const useAvis = create<EtatAvis>()(set => ({
  avis: [],
  ajouter: (ton, texte) => set(etat => ({ avis: [...etat.avis, { id: prochainId++, ton, texte }] })),
  retirer: id => set(etat => ({ avis: etat.avis.filter(avis => avis.id !== id) }))
}));

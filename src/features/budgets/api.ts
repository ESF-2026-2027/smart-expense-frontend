"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import {
  previsionSchema,
  situationSchema,
  type SaisiePrevision,
  type StatutPrevision
} from "./schemas";

const BASE = "/depenses/api/backend/api";
const TAILLE_PAGE = 50;
const INJOIGNABLE = "Impossible de joindre le serveur. Réessayez dans un instant.";

/** Refus ou panne du backend, avec un message à montrer tel quel à l'utilisateur. */
class ErreurApi extends Error {}

/** Appel provisoire : src/lib/api/client.ts (P8) le remplacera. */
async function appeler<T>(schema: z.ZodType<T>, chemin: string, init?: RequestInit): Promise<T> {
  const reponse = await fetch(`${BASE}${chemin}`, {
    ...init,
    headers: init?.body ? { "Content-Type": "application/json" } : undefined
  }).catch(() => {
    throw new ErreurApi(INJOIGNABLE);
  });
  const corps: unknown = await reponse.json().catch(() => null);
  if (!reponse.ok) {
    // Seuls 400, 403, 404 et 409 portent un message écrit pour l'utilisateur.
    const erreur = z.object({ message: z.string() }).safeParse(corps);
    const lisible = [400, 403, 404, 409].includes(reponse.status) && erreur.success;
    throw new ErreurApi(lisible ? erreur.data.message : INJOIGNABLE);
  }
  const resultat = schema.safeParse(corps);
  if (!resultat.success) throw new ErreurApi("Réponse inattendue du serveur.");
  return resultat.data;
}

/** Tout est sous la même clé : une prévision change aussi la situation des budgets. */
const CLE = ["budgets"] as const;

export function useSituations() {
  return useQuery({
    queryKey: [...CLE, "situations"],
    queryFn: ({ signal }) => appeler(z.array(situationSchema), "/budgets/situations", { signal }),
    retry: 1
  });
}

export function usePrevisions(statut: StatutPrevision | null) {
  return useInfiniteQuery({
    queryKey: [...CLE, "previsions", statut],
    queryFn: ({ pageParam, signal }) => {
      const parametres = new URLSearchParams({ page: `${pageParam}`, taille: `${TAILLE_PAGE}` });
      if (statut) parametres.set("statut", statut);
      return appeler(z.array(previsionSchema), `/previsions?${parametres}`, { signal });
    },
    initialPageParam: 0,
    getNextPageParam: (derniere, pages) =>
      derniere.length === TAILLE_PAGE ? pages.length : undefined,
    retry: 1
  });
}

/** Crée la prévision, ou la modifie si un identifiant est donné. */
export function useEnregistrerPrevision(id?: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (saisie: SaisiePrevision) =>
      appeler(previsionSchema, id ? `/previsions/${id}` : "/previsions", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(saisie)
      }),
    // Même après un refus : la prévision a pu être annulée par quelqu'un d'autre.
    onSettled: () => client.invalidateQueries({ queryKey: CLE })
  });
}

export function useAnnulerPrevision() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      appeler(previsionSchema, `/previsions/${id}/annulation`, { method: "POST" }),
    onSettled: () => client.invalidateQueries({ queryKey: CLE })
  });
}

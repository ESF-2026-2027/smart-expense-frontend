import { NextResponse } from "next/server";

/**
 * Garde des pages, exécutée avant chaque requête (S2, P8).
 *
 * Squelette : laisse tout passer. À faire :
 *  - rediriger un visiteur sans session vers /depenses/api/auth/sso/start ;
 *  - masquer les pages du gestionnaire à un employé ;
 *  - définir `config.matcher`, sans les fichiers de Next ni les routes d'authentification.
 *
 * La vraie protection reste dans le backend. Next 16 nomme ce fichier proxy.ts : c'est l'ancien
 * middleware.ts.
 */
export function proxy() {
  return NextResponse.next();
}

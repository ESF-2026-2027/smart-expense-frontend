/**
 * Renouvellement du jeton d'accès, valable 15 min (S2, P8).
 *
 * Squelette : répond 501. À faire : appeler POST /api/auth/refresh du Kernel avec le jeton de
 * rafraîchissement de la session, X-Client-Id et X-Api-Key, puis mettre la session à jour.
 */
export function POST() {
  return Response.json(
    { error: "NON_IMPLEMENTE", message: "Route à écrire : P8, S2 (renouvellement du jeton)" },
    { status: 501 }
  );
}

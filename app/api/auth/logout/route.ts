/**
 * Déconnexion (S2, P8).
 *
 * Squelette : répond 501. À faire : révoquer les jetons au Kernel (POST /api/auth/logout),
 * détruire la session, puis renvoyer vers la déconnexion de YowAuth.
 */
export function POST() {
  return Response.json(
    { error: "NON_IMPLEMENTE", message: "Route à écrire : P8, S2 (déconnexion)" },
    { status: 501 }
  );
}

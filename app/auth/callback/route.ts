/**
 * Retour de YowAuth, à l'adresse déclarée dans YOWAUTH_REDIRECT_URI (S2, P8).
 *
 * Squelette : répond 501. À faire avec le module yowauth-sso.ts, à copier tel quel dans
 * src/server/auth/ : vérifier le state, échanger le code au Kernel (POST /oauth2/token),
 * supprimer le cookie temporaire, puis ouvrir la session avec les jetons, le tenant et
 * l'organisation.
 */
export function GET() {
  return Response.json(
    { error: "NON_IMPLEMENTE", message: "Route à écrire : P8, S2 (retour du SSO)" },
    { status: 501 }
  );
}

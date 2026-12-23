/**
 * Départ de la connexion vers YowAuth (S2, P8), pour les boutons « Connexion » et « Créer un
 * compte » (?prompt=create).
 *
 * Squelette : répond 501. À faire avec le module yowauth-sso.ts, à copier tel quel dans
 * src/server/auth/ : poser le cookie temporaire du state et du vérificateur PKCE (HttpOnly,
 * Secure, SameSite=Lax, 10 min, chemin /depenses/auth/callback), puis rediriger vers YowAuth.
 */
export function GET() {
  return Response.json(
    { error: "NON_IMPLEMENTE", message: "Route à écrire : P8, S2 (départ du SSO)" },
    { status: 501 }
  );
}

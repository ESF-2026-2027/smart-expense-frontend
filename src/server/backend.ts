import "server-only";

/**
 * Appel du backend pour le compte de l'utilisateur connecté (S2, P8).
 *
 * Squelette. À faire : ajouter `Authorization: Bearer <jeton de la session>` et
 * `X-Correlation-Id`, appeler BACKEND_URL, et sur un 401 rafraîchir le jeton une fois puis
 * rejouer l'appel. Ne jamais recopier X-Tenant-Id ni X-Organization-Id venant du navigateur.
 */
export async function appelerBackend(chemin: string): Promise<Response> {
  throw new Error(`À écrire : P8, S2 (appel du backend sur ${chemin})`);
}

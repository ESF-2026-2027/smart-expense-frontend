/**
 * Relais du navigateur vers le backend (S2, P8).
 *
 * Squelette : répond 501. À faire avec src/server/backend.ts :
 *  - n'accepter que les chemins api/… ;
 *  - ajouter Authorization: Bearer <jeton de la session> et X-Correlation-Id ;
 *  - ne jamais recopier X-Tenant-Id ni X-Organization-Id venant du navigateur ;
 *  - transmettre les flux SSE sans les retenir.
 */
function nonImplemente() {
  return Response.json(
    { error: "NON_IMPLEMENTE", message: "Route à écrire : P8, S2 (relais vers le backend)" },
    { status: 501 }
  );
}

export const GET = nonImplemente;
export const POST = nonImplemente;
export const PUT = nonImplemente;
export const PATCH = nonImplemente;
export const DELETE = nonImplemente;

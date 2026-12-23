import "server-only";

/**
 * Session du BFF (S2, P8).
 *
 * Squelette. Les jetons du Kernel restent côté serveur ; le navigateur ne reçoit qu'un cookie
 * opaque HttpOnly, Secure, SameSite=Lax. À décider au sprint 0 par P8 : stockage dans le Redis
 * partagé ou dans un cookie chiffré.
 */
export type Session = {
  jetonAcces: string;
  jetonRafraichissement: string;
  /** Expiration du jeton d'accès (15 min après son émission), en millisecondes depuis 1970. */
  expireA: number;
  tenantId: string;
  organisationId: string;
};

import type { NextConfig } from "next";

/**
 * Provisoire (P7) : en développement, app/api/backend-local répond à la place de app/api/backend.
 * À supprimer, avec ce dossier, quand P8 a écrit ce relais.
 */
const backendLocal = process.env.NODE_ENV === "development" && !!process.env.BACKEND_DIRECT_URL;

const nextConfig: NextConfig = {
  output: "standalone",
  // Le front est servi sous /depenses par Traefik (sans retrait du préfixe).
  // Garder cette valeur identique à la règle PathPrefix et au healthcheck de docker-compose.prod.yml.
  basePath: "/depenses",
  // Pas de fichier AGENTS.md (consignes pour assistants IA) généré par next dev ou next build.
  agentRules: false,
  rewrites: async () => ({
    beforeFiles: backendLocal
      ? [{ source: "/api/backend/api/:chemin*", destination: "/api/backend-local/:chemin*" }]
      : [],
    afterFiles: [],
    fallback: []
  }),
  experimental: {
    agentUpgrade: false
  }
};

export default nextConfig;

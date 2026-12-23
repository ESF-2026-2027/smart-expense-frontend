import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Le front est servi sous /depenses par Traefik (sans retrait du préfixe).
  // Garder cette valeur identique à la règle PathPrefix et au healthcheck de docker-compose.prod.yml.
  basePath: "/depenses",
  // Pas de fichier AGENTS.md (consignes pour assistants IA) généré par next dev ou next build.
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
};

export default nextConfig;

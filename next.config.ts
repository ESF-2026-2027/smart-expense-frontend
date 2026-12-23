import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Le front est servi sous /depenses par Traefik (sans retrait du préfixe).
  // Garder cette valeur identique à la règle PathPrefix et au healthcheck de docker-compose.prod.yml.
  basePath: "/depenses"
};

export default nextConfig;

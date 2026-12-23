import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next.js 16 a supprimé `next lint` : le lint se lance avec `eslint .` et cette configuration.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Sorties de build et fichier généré par Next.js.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"])
]);

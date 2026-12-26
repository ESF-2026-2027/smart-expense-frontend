import type { NextRequest } from "next/server";

/**
 * Provisoire (P7), `npm run dev` seulement : relaie les écrans vers BACKEND_DIRECT_URL, sans jeton.
 * À supprimer, avec la réécriture de next.config.ts, quand P8 a écrit app/api/backend.
 *
 * Une simple réécriture de Next ne suffit pas : elle ajoute X-Forwarded-For, et le profil
 * jeton-fictif du backend refuse alors la requête (401). En échange, ce relais contrôle lui-même
 * que l'appel vient de cette machine.
 */
const ADRESSES_LOCALES = ["127.0.0.1", "::1", "::ffff:127.0.0.1"];

async function relayer(requete: NextRequest, { params }: { params: Promise<{ chemin: string[] }> }) {
  const backend = process.env.BACKEND_DIRECT_URL;
  const client = requete.headers.get("x-forwarded-for") ?? "";
  if (process.env.NODE_ENV !== "development" || !backend || !ADRESSES_LOCALES.includes(client)) {
    return Response.json({ message: "Relais réservé au développement local." }, { status: 404 });
  }
  const chemin = (await params).chemin.map(encodeURIComponent).join("/");
  const type = requete.headers.get("content-type");
  try {
    const reponse = await fetch(`${backend}/api/${chemin}${requete.nextUrl.search}`, {
      method: requete.method,
      headers: type ? { "Content-Type": type } : undefined,
      body: requete.method === "GET" ? undefined : await requete.arrayBuffer(),
      cache: "no-store"
    });
    return new Response(reponse.body, {
      status: reponse.status,
      headers: { "Content-Type": reponse.headers.get("content-type") ?? "application/json" }
    });
  } catch {
    return Response.json({ message: "Backend local injoignable." }, { status: 502 });
  }
}

export { relayer as GET, relayer as POST, relayer as PUT, relayer as PATCH, relayer as DELETE };

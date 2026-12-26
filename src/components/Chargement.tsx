export function Chargement({ libelle = "Chargement…" }: { libelle?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-10 text-discret">
      <span
        aria-hidden
        className="size-5 animate-spin rounded-full border-2 border-marque border-r-transparent"
      />
      {libelle}
    </div>
  );
}

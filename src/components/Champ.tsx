import { useId, type ComponentProps, type ReactNode } from "react";
import { classes } from "@/lib/classes";

type Commun = {
  libelle: string;
  /** Message d'erreur : le champ passe en rouge et le message est lu par les lecteurs d'écran. */
  erreur?: string;
  aide?: string;
};

const SAISIE =
  "w-full min-h-11 rounded-lg border bg-surface px-3 py-2 text-texte disabled:bg-fond disabled:text-discret";

/** Attributs communs à la saisie, à son libellé et à ses messages. */
function useSaisie(id: string | undefined, erreur?: string, aide?: string) {
  const idGenere = useId();
  const idChamp = id ?? idGenere;
  return {
    id: idChamp,
    "aria-invalid": erreur ? true : undefined,
    "aria-describedby": erreur || aide ? `${idChamp}-message` : undefined,
    className: classes(SAISIE, erreur ? "border-erreur" : "border-contour")
  };
}

function Cadre({ id, libelle, erreur, aide, children }: Commun & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-medium">
        {libelle}
      </label>
      {children}
      {(erreur || aide) && (
        <p id={`${id}-message`} className={classes("text-sm", erreur ? "text-erreur" : "text-discret")}>
          {erreur ?? aide}
        </p>
      )}
    </div>
  );
}

type ChampProps = Commun &
  Omit<ComponentProps<"input">, "className"> & {
    /** Unité affichée à droite de la saisie, par exemple « FCFA ». */
    suffixe?: string;
  };

export function Champ({ libelle, erreur, aide, suffixe, id, ...props }: ChampProps) {
  const saisie = useSaisie(id, erreur, aide);
  return (
    <Cadre id={saisie.id} libelle={libelle} erreur={erreur} aide={aide}>
      <div className="relative">
        <input {...props} {...saisie} className={classes(saisie.className, suffixe && "pr-16")} />
        {suffixe && (
          <span aria-hidden className="absolute inset-y-0 right-3 flex items-center text-sm text-discret">
            {suffixe}
          </span>
        )}
      </div>
    </Cadre>
  );
}

/** Montant en FCFA. Lire la saisie avec lireMontant (@/lib/montant) avant l'envoi. */
export function ChampMontant(props: Omit<ChampProps, "suffixe" | "type" | "inputMode">) {
  return <Champ {...props} type="text" inputMode="decimal" autoComplete="off" suffixe="FCFA" />;
}

export function ChampListe({
  libelle,
  erreur,
  aide,
  id,
  children,
  ...props
}: Commun & Omit<ComponentProps<"select">, "className">) {
  const saisie = useSaisie(id, erreur, aide);
  return (
    <Cadre id={saisie.id} libelle={libelle} erreur={erreur} aide={aide}>
      <select {...props} {...saisie}>
        {children}
      </select>
    </Cadre>
  );
}

export function ChampTexte({
  libelle,
  erreur,
  aide,
  id,
  rows = 4,
  ...props
}: Commun & Omit<ComponentProps<"textarea">, "className">) {
  const saisie = useSaisie(id, erreur, aide);
  return (
    <Cadre id={saisie.id} libelle={libelle} erreur={erreur} aide={aide}>
      <textarea rows={rows} {...props} {...saisie} />
    </Cadre>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { classes } from "@/lib/classes";

const ONGLETS = [
  { href: "/budgets", libelle: "Situation" },
  { href: "/budgets/previsions", libelle: "Prévisions" }
];

export function EnTeteBudgets({ children }: { children: ReactNode }) {
  const chemin = usePathname();
  return (
    <>
      <header className="border-b-4 border-accent bg-linear-to-r from-nuit to-marque text-white">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-8">
          <h1 className="text-3xl font-bold">Budgets</h1>
          <nav aria-label="Budgets" className="mt-4 flex gap-2">
            {ONGLETS.map(({ href, libelle }) => (
              <Link
                key={href}
                href={href}
                aria-current={chemin === href ? "page" : undefined}
                className={classes(
                  "inline-flex min-h-11 items-center rounded-t-lg px-4 font-semibold focus-visible:outline-white",
                  chemin === href ? "bg-fond text-marque-fonce" : "text-white hover:bg-white/15"
                )}
              >
                {libelle}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-4 sm:p-8">{children}</main>
    </>
  );
}

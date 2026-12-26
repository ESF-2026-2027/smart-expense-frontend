import type { Metadata } from "next";
import { SituationBudgets } from "@/features/budgets/components/SituationBudgets";

export const metadata: Metadata = { title: "Situation des budgets" };

/** Situation des budgets (P7). La création et la modification des budgets viendront de P6. */
export default function BudgetsPage() {
  return <SituationBudgets />;
}

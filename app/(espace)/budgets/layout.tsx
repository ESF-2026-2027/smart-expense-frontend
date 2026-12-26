import type { ReactNode } from "react";
import { EnTeteBudgets } from "@/features/budgets/components/EnTeteBudgets";

export default function BudgetsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <EnTeteBudgets>{children}</EnTeteBudgets>;
}

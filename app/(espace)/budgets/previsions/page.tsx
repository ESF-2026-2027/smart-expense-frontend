import type { Metadata } from "next";
import { ListePrevisions } from "@/features/budgets/components/ListePrevisions";

export const metadata: Metadata = { title: "Dépenses prévisionnelles" };

export default function PrevisionsPage() {
  return <ListePrevisions />;
}

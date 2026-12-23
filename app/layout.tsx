import type { Metadata } from "next";
import "../src/theme/globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "smart-expense-f",
  description: "Projet généré par Yowyob Initializr"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

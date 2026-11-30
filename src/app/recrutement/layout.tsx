import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/siteSeo";

export const metadata = pageMetadata(
  "/recrutement",
  "Emploi ménage à La Flèche | Recrutement Luméa Services",
  "Rejoignez Luméa Services à La Flèche. Découvrez notre entreprise et envoyez votre candidature pour des prestations de ménage et de services à domicile.",
);

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}

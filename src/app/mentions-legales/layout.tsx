import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/siteSeo";

export const metadata = pageMetadata(
  "/mentions-legales",
  "Mentions légales | Luméa Services",
  "Informations sur l’éditeur du site Luméa Services, ses coordonnées et sa déclaration de services à la personne. Agence située à La Flèche.",
);

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/siteSeo";

export const metadata = pageMetadata(
  "/a-propos",
  "À propos de Luméa Services | Agence à La Flèche",
  "Découvrez Luméa Services, entreprise indépendante à La Flèche : notre histoire, notre équipe et notre approche des services à domicile de proximité.",
);

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}

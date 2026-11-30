import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/siteSeo";

export const metadata = pageMetadata(
  "/politique-confidentialite",
  "Politique de confidentialité | Luméa Services",
  "Découvrez comment Luméa Services traite vos données personnelles, les finalités de collecte et les moyens d’exercer vos droits.",
);

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}

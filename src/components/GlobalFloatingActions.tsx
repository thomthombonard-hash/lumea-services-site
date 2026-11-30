"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LumeaIcon from "@/components/LumeaIcon";
import { areaQuoteHref, localAreas } from "@/lib/interventionAreas";
import { CHRISTMAS_CONTEST } from "@/lib/christmasContest";

export default function GlobalFloatingActions() {
  const pathname = usePathname();
  const area = localAreas.find((item) => pathname === `/zone-intervention/${item.slug}`);
  const service = pathname.match(/^\/services\/particuliers\/(menage|vitrerie|nettoyage)$/)?.[1];
  const quoteHref = area ? areaQuoteHref(area.slug) : service ? `/contact?service=${service}#prenom` : "/contact#prenom";

  if (pathname === "/qui-peut-maider" || pathname === CHRISTMAS_CONTEST.pagePath) {
    return null;
  }

  return (
    <>
      <div className="site-floating-actions fixed inset-x-0 bottom-0 z-[70] grid grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] gap-2 border-t border-[#d6deea] bg-white px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">
        <a
          href="tel:0673258816"
          className="flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border border-[#0d1c35] px-1 text-center text-sm font-bold text-[#0d1c35]"
        >
          <LumeaIcon name="phone" className="h-4 w-4 shrink-0" /> Appeler
        </a>
        <Link
          href={quoteHref}
          className="flex min-h-11 items-center justify-center rounded-lg bg-[#ffbd3b] px-1 text-center text-sm font-bold text-[#0d1c35]"
        >
          Demander un devis
        </Link>
      </div>

      <div className={`site-floating-actions hidden ${pathname === "/" ? "" : "md:flex"} fixed bottom-8 right-6 z-[70] flex-col items-end gap-3`}>
        <a
          href="tel:0673258816"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0d2446] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#1b3e64]"
        >
          <LumeaIcon name="phone" className="h-4 w-4" /> 06 73 25 88 16
        </a>


      </div>
    </>
  );
}

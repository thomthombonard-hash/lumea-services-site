import Link from "next/link";
import { localAreas } from "@/lib/interventionAreas";

export default function InterventionAreaSection() {
  return (
    <section aria-labelledby="intervention-area-title" className="site-page-section border-y border-[#dce4ec] bg-[#f2f7fb]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#0d4772]">Près de chez vous</p>
          <h2 id="intervention-area-title" className="mt-3 text-3xl font-extrabold tracking-tight text-[#0d1c35]">La Flèche, ses alentours à 20 km et Sablé-sur-Sarthe</h2>
          <p className="mt-4 leading-relaxed text-[#37465b]">Une agence à La Flèche pour organiser vos prestations à domicile dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe. Donnez-nous votre adresse : nous vérifions avec vous les possibilités de passage.</p>
          <Link href="/zone-intervention" className="site-page-button mt-6">Voir notre zone d’intervention</Link>
        </div>
        <nav aria-label="Nos secteurs de proximité" className="grid content-center gap-3">
          {localAreas.map((area) => (
            <Link key={area.slug} href={`/zone-intervention/${area.slug}`} className="site-page-card flex min-h-14 items-center justify-between gap-4 p-4 font-bold text-[#0d2446] transition hover:border-[#0d4772] hover:bg-[#fcf3e2]">
              {area.name}<span aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

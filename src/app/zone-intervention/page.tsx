import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { localAreas, nearbyCommunes } from "@/lib/interventionAreas";
import { pageMetadata, siteOrigin } from "@/lib/siteSeo";

export const metadata = pageMetadata("/zone-intervention", "Ménage autour de La Flèche : notre zone | Luméa Services", "Ménage, vitres et grand nettoyage à La Flèche, dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe. Consultez notre zone et demandez un devis.");

export default function InterventionAreaPage() {
  return (
    <main className="site-page">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${siteOrigin}/` },
        { "@type": "ListItem", position: 2, name: "Zone d’intervention", item: `${siteOrigin}/zone-intervention` },
      ] }} />
      <section className="site-page-hero">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Link href="/" className="text-sm font-semibold underline underline-offset-4">Accueil</Link>
          <p className="mt-7 text-sm font-bold uppercase tracking-wider text-[#0d4772]">Notre secteur de proximité</p>
          <h1 className="mt-3 max-w-4xl">La Flèche et ses alentours, ainsi que Sablé-sur-Sarthe</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">Pour votre ménage, vos vitres ou un grand nettoyage, nous intervenons à La Flèche, dans les communes à 20 km maximum autour, ainsi qu’à Sablé-sur-Sarthe. Expliquez-nous votre besoin et indiquez votre adresse pour préparer votre devis.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/contact#prenom" className="site-page-button">Demander un devis dans ma commune</Link><a href="tel:0673258816" className="site-page-button-secondary">06 73 25 88 16</a></div>
        </div>
      </section>
      <section className="site-page-section">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold text-[#0d1c35]">Notre secteur autour de La Flèche</h2>
          <p className="mt-4 max-w-3xl leading-relaxed">Notre secteur comprend notamment les communes ci-dessous, dans un rayon de 20 km autour de La Flèche. Pour une adresse en limite de secteur ou une commune non citée, contactez-nous. L’organisation dépend du lieu exact, de la prestation et des disponibilités.</p>
          <ul className="mt-6 flex flex-wrap gap-3">{nearbyCommunes.map((name) => <li key={name} className="rounded-full border border-[#dce4ec] bg-[#f2f7fb] px-4 py-2 text-sm font-semibold">{name}</li>)}</ul>
          <div className="site-page-card mt-6 p-6"><h3 className="text-xl font-bold text-[#0d2446]">Également à Sablé-sur-Sarthe</h3><p className="mt-3 leading-relaxed">En complément du secteur de proximité autour de La Flèche, nous intervenons aussi à Sablé-sur-Sarthe pour le ménage, les vitres et le grand nettoyage. Indiquez votre adresse et vos disponibilités dans votre demande : notre agence confirme les possibilités de passage.</p><Link href="/contact#prenom" className="mt-4 inline-flex font-bold text-[#0d4772] underline underline-offset-4">Demander mon devis à Sablé-sur-Sarthe</Link></div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">{localAreas.map((area) => (
            <article key={area.slug} className="site-page-card flex flex-col p-6"><h3 className="text-xl font-bold text-[#0d2446]">{area.name}</h3><p className="mt-3 flex-1 leading-relaxed">{area.summary}</p><Link href={`/zone-intervention/${area.slug}`} className="mt-5 font-bold text-[#0d4772] underline underline-offset-4">Nos services à {area.name} →</Link></article>
          ))}</div>
        </div>
      </section>
      <section className="site-page-section border-y border-[#dce4ec] bg-[#fcf3e2]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-2">
          <div><h2 className="text-2xl font-bold text-[#0d1c35]">Un seul point de contact à La Flèche</h2><p className="mt-4 leading-relaxed">Notre agence se trouve au 4 rue Fontevrault, 72200 La Flèche. C’est depuis cette adresse que nous organisons les devis, les plannings et le suivi des prestations dans les communes voisines.</p><Link href="/contact" className="mt-5 inline-flex font-bold text-[#0d4772] underline underline-offset-4">Contacter l’agence</Link></div>
          <div><h2 className="text-2xl font-bold text-[#0d1c35]">Comment vérifier mon adresse ?</h2><ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed"><li>Indiquez votre commune, votre code postal et les tâches souhaitées.</li><li>Précisez la fréquence et vos jours possibles, ou la date souhaitée pour un passage ponctuel.</li><li>Nous confirmons les possibilités d’intervention et préparons votre devis avant tout accord.</li></ol></div>
        </div>
      </section>
      <section className="site-page-section"><div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-2xl font-bold text-[#0d1c35]">Quelle prestation recherchez-vous ?</h2><div className="mt-6 grid gap-4 sm:grid-cols-3">{[
        ["menage", "Ménage à domicile", "31 € TTC/h. Produits et matériel à prévoir par le client."],
        ["vitrerie", "Nettoyage des vitres", "34 € TTC/h. Produits et matériel fournis par Luméa."],
        ["nettoyage", "Grand nettoyage", "Sur devis selon l’état du logement et les tâches souhaitées."],
      ].map(([slug, title, text]) => <Link key={slug} href={`/services/particuliers/${slug}`} className="site-page-card p-6 hover:border-[#0d4772]"><h3 className="text-lg font-bold text-[#0d2446]">{title} →</h3><p className="mt-3 leading-relaxed">{text}</p></Link>)}</div></div></section>
    </main>
  );
}

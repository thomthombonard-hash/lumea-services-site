import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { areaQuoteHref, localAreas } from "@/lib/interventionAreas";
import { businessId, pageMetadata, siteOrigin } from "@/lib/siteSeo";

type Props = { params: Promise<{ commune: string }> };

const areaPhotos: Record<(typeof localAreas)[number]["slug"], { src: string; alt: string; position: string }> = {
  "bazouges-cre-sur-loir": {
    src: "/brand/lumea-home-hero.webp",
    alt: "Illustration d’une prestation d’entretien à domicile dans un intérieur lumineux",
    position: "50% 50%",
  },
  "clermont-creans": {
    src: "/brand/lumea-menage.webp",
    alt: "Illustration du dépoussiérage d’un meuble avec un chiffon microfibre",
    position: "50% 25%",
  },
  crosmieres: {
    src: "/brand/lumea-vitrerie.webp",
    alt: "Illustration du nettoyage d’une baie vitrée à la raclette",
    position: "50% 40%",
  },
};
export const dynamicParams = false;
export function generateStaticParams() { return localAreas.map((area) => ({ commune: area.slug })); }

export async function generateMetadata({ params }: Props) {
  const { commune } = await params;
  const area = localAreas.find((item) => item.slug === commune);
  if (!area) notFound();
  return pageMetadata(`/zone-intervention/${area.slug}`, `Ménage et vitres à ${area.name} | Luméa Services`, `${area.summary} Ménage à 31 € TTC/h, vitres à 34 € TTC/h, grand nettoyage sur devis. Agence à La Flèche.`, areaPhotos[area.slug].src);
}

export default async function LocalAreaPage({ params }: Props) {
  const { commune } = await params;
  const area = localAreas.find((item) => item.slug === commune);
  if (!area) notFound();
  const url = `${siteOrigin}/zone-intervention/${area.slug}`;
  const photo = areaPhotos[area.slug];
  return (
    <main className="site-page">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Service", name: `Ménage et entretien à domicile à ${area.name}`, url, provider: { "@id": businessId, "@type": "LocalBusiness", name: "Luméa Services", url: siteOrigin }, areaServed: { "@type": "City", name: area.name }, serviceType: ["Ménage à domicile", "Nettoyage des vitres", "Grand nettoyage"] },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${siteOrigin}/` },
          { "@type": "ListItem", position: 2, name: "Zone d’intervention", item: `${siteOrigin}/zone-intervention` },
          { "@type": "ListItem", position: 3, name: area.name, item: url },
        ] },
      ] }} />
      <section className="site-page-hero"><div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Fil d’Ariane" className="flex flex-wrap gap-2 text-sm"><Link href="/" className="underline underline-offset-4">Accueil</Link><span aria-hidden="true">/</span><Link href="/zone-intervention" className="underline underline-offset-4">Zone d’intervention</Link><span aria-hidden="true">/</span><span aria-current="page">{area.name}</span></nav>
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-wider text-[#0d4772]">Services aux particuliers · Agence de La Flèche</p>
            <h1 className="mt-3" style={{ fontSize: "clamp(2.1rem, 3.5vw, 3.5rem)" }}>Ménage et nettoyage de vitres à {area.name}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed">{area.introduction}</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link href={areaQuoteHref(area.slug)} className="site-page-button">Mon devis à {area.name}</Link><a href="tel:0673258816" className="site-page-button-secondary">Appeler l’agence</a></div>
          </div>
          <figure className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-[#e9dfce] bg-white shadow-sm">
            <div className="relative aspect-[4/3] sm:aspect-[4/5]">
              <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1200px) 440px, (min-width: 1024px) 40vw, (min-width: 640px) 512px, calc(100vw - 40px)" className="object-cover" style={{ objectPosition: photo.position }} />
            </div>
            <figcaption className="border-t border-[#e9dfce] px-5 py-3 text-sm leading-relaxed text-[#37465b]">Illustration de nos prestations à domicile · Luméa Services</figcaption>
          </figure>
        </div>
      </div></section>
      <section className="site-page-section"><div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div><h2 className="text-3xl font-bold text-[#0d1c35]">{area.heading}</h2><div className="mt-5 space-y-4 leading-relaxed">{area.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
        <aside className="site-page-card self-start bg-[#f2f7fb] p-6 sm:p-8"><h2 className="text-2xl font-bold text-[#0d1c35]">{area.preparationTitle}</h2><p className="mt-4 leading-relaxed">{area.preparation}</p></aside>
      </div></section>
      <section className="site-page-section border-y border-[#dce4ec] bg-[#f2f7fb]"><div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-3xl font-bold text-[#0d1c35]">Les prestations et leurs tarifs</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">{[
          { slug: "menage", title: "Ménage à domicile", price: "31 € TTC/h", text: "Entretien des sols, des surfaces, de la cuisine et des sanitaires selon les tâches convenues. Produits et matériel fournis par le client." },
          { slug: "vitrerie", title: "Nettoyage des vitres", price: "34 € TTC/h", text: "Fenêtres et baies selon leur accessibilité et le périmètre prévu. Produits et matériel fournis par Luméa Services." },
          { slug: "nettoyage", title: "Grand nettoyage", price: "Sur devis", text: "Un chiffrage adapté à la surface, à l’état du logement et aux tâches souhaitées. Les moyens et conditions sont précisés au devis." },
        ].map((service) => <article key={service.slug} className="site-page-card flex flex-col p-6"><h3 className="text-xl font-bold text-[#0d1c35]">{service.title}</h3><p className="mt-3 text-2xl font-extrabold text-[#0d2446]">{service.price}</p><p className="mt-4 flex-1 leading-relaxed">{service.text}</p><Link href={`/services/particuliers/${service.slug}`} className="mt-5 font-bold text-[#0d4772] underline underline-offset-4">Détail de la prestation</Link><Link href={areaQuoteHref(area.slug, service.slug)} className="site-page-button mt-4">Demander ce service</Link></article>)}</div>
        <p className="mt-5 text-sm leading-relaxed">Ménage et vitrerie : tarifs sans supplément. Le temps prévu est indiqué au devis avant votre accord. <Link href="/#credit-impot" className="font-semibold underline underline-offset-4">Consulter les conditions du crédit d’impôt et de l’Avance immédiate</Link>.</p>
      </div></section>
      <section className="site-page-section"><div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-2">
        <div><h2 className="text-2xl font-bold text-[#0d1c35]">{area.question}</h2><p className="mt-4 leading-relaxed">{area.answer}</p></div>
        <div className="site-page-card bg-[#fcf3e2] p-6"><h2 className="text-2xl font-bold text-[#0d1c35]">Parlons de votre logement</h2><p className="mt-4 leading-relaxed">Précisez votre adresse, les pièces ou les vitres concernées et vos disponibilités. Votre demande est transmise à l’agence de La Flèche, qui vous confirme les possibilités de passage.</p><Link href={areaQuoteHref(area.slug)} className="site-page-button mt-5">Préparer mon devis gratuit</Link></div>
        <Link href="/zone-intervention" className="font-semibold text-[#0d4772] underline underline-offset-4">Voir toutes les communes desservies →</Link>
      </div></section>
    </main>
  );
}

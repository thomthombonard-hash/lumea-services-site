import InterventionAreaSection from "@/components/InterventionAreaSection";
import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";
import JsonLd from "@/components/JsonLd";
import { homeQuoteServices } from "@/lib/homeQuoteServices";
import { serviceBreadcrumb, serviceStructuredData } from "@/lib/siteSeo";

const revealOnScroll = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

type Props = {
  audience: "Particuliers";
  title: string;              // H1 SEO
  subtitle: string;           // intro courte
  locationLine?: string;      // ex: "La Flèche, ses alentours à 20 km et Sablé-sur-Sarthe"
  img: string;                // /optimized/xxx.webp
  imgAlt: string;
  bullets: string[];          // liste simple (lisible Google)
  details?: string[];         // paragraphes (optionnel)
  path: string;
  quoteService?: (typeof homeQuoteServices)[number]["slug"];
  questions?: { question: string; answer: string }[];
  introduction?: string;
  steps?: string[];
  sections?: { title: string; paragraphs: string[]; items?: string[] }[];
  pricing?: { title: string; amount: string; afterCredit?: string; paragraphs: string[] };
  taxNote?: string;
};

export default function ServiceTemplate({
  audience,
  title,
  subtitle,
  locationLine = "La Flèche, ses alentours à 20 km et Sablé-sur-Sarthe",
  img,
  imgAlt,
  bullets,
  details = [],
  path,
  quoteService,
  questions = [],
  introduction,
  steps,
  sections = [],
  pricing,
  taxNote,
}: Props) {
  // Les pages de devis doivent rester lisibles avant le chargement du JavaScript.
  const fadeUp = quoteService ? { initial: false as const } : revealOnScroll;
  const quoteHref = quoteService ? `/contact?service=${quoteService}#prenom` : "/contact#prenom";

  return (
    <main className="site-page">
      <JsonLd data={serviceBreadcrumb(path, title)} />
      {quoteService && <JsonLd data={serviceStructuredData(path, title, subtitle, img)} />}
      {/* HERO */}
      <section className="site-page-hero">
        <div className="mx-auto max-w-6xl px-6">
          <nav aria-label="Fil d’Ariane" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[#37465b]">
            <Link className="underline underline-offset-4" href="/">Accueil</Link>
            <span aria-hidden="true">/</span>
            <Link className="underline underline-offset-4" href="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <motion.div {...fadeUp}>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#0d4772]">
                {audience}
              </p>

              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#1E293B] leading-tight">
                {title}
              </h1>

              <p className="mt-4 text-lg text-gray-700 leading-relaxed">
                {subtitle}
              </p>

              {/* Localisation (SEO + rassurance) */}
              <p className="mt-4 text-sm text-gray-600">
                Zone d’intervention : <strong>{locationLine}</strong>
              </p>

              <div className="mt-7 flex gap-3 flex-wrap">
                <Link
                  href={quoteHref}
                  className="site-page-button"
                >
                  Demander un devis
                </Link>
                <Link
                  href="/services"
                  className="site-page-button-secondary"
                >
                  Voir tous les services
                </Link>
              </div>

              <p className="mt-5 text-sm text-[#37465b]">
                Crédit d’impôt de 50 % sous conditions. <Link href="/#credit-impot" className="font-bold text-[#0d4772] underline underline-offset-4">Voir les modalités</Link>.
              </p>
            </motion.div>

            {/* Image (style identique à tes cartes) */}
            <motion.div
              {...fadeUp}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#e9dfce] bg-white"
            >
              <Image
                src={img}
                alt={imgAlt}
                fill
                priority
                quality={75}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTENU */}
      <section className="site-page-section">
        <div className="mx-auto max-w-6xl px-6 grid gap-10 lg:grid-cols-2">
          {/* Bloc prestation */}
          <motion.div {...fadeUp} className="site-page-card p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B]">
              Ce que comprend notre prestation
            </h2>
            <p className="mt-3 text-gray-700 leading-relaxed">
              {introduction || "Chez Luméa Services, chaque intervention est adaptée à vos besoins. Notre objectif : un résultat propre, régulier et fiable, avec une organisation simple."}
            </p>
            <ul className="mt-5 space-y-2 text-gray-700 list-disc pl-5">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            {details.length > 0 && (
              <div className="mt-6 space-y-3">
                {details.map((t, idx) => (
                  <p key={idx} className="text-gray-700 leading-relaxed">
                    {t}
                  </p>
                ))}
              </div>
            )}
          </motion.div>

          {/* Bloc organisation */}
          <motion.div {...fadeUp} className="site-page-card p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B]">Comment ça se passe ?</h2>
            <ol className="mt-5 space-y-2 text-gray-700 list-decimal pl-5">
              {(steps || [
                "Vous décrivez votre besoin (surface, fréquence, contraintes).",
                "On vous propose un devis clair et une organisation adaptée.",
                "Intervention et suivi qualité par Luméa Services.",
              ]).map((step) => <li key={step}>{step}</li>)}
            </ol>

            {/* Crédit d’impôt (Particuliers) */}
              <div className="mt-7 rounded-2xl border border-[#dce4ec] bg-[#f2f7fb] p-5">
                <h3 className="text-lg font-bold text-[#1E293B]">
                  Crédit d’impôt de 50 % sous conditions
                </h3>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                  Selon votre situation, les prestations réalisées à votre domicile peuvent être
                  <strong> éligibles à un crédit d’impôt de 50 %</strong> dans les limites et conditions du dispositif, encadré par
                  l’article <strong>199 sexdecies du Code général des impôts</strong>.
                </p>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                  Nous vous remettons une <strong>attestation fiscale</strong> récapitulative pour vos démarches.
                </p>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                  Avec l’Avance immédiate de l’Urssaf, après activation du service et sous réserve d’éligibilité, vous réglez directement votre reste à charge. L’agence vous accompagne dans la mise en place.
                </p>
                {taxNote && <p className="mt-3 text-sm text-gray-700 leading-relaxed">{taxNote}</p>}
              </div>

            <p className="mt-7 text-sm text-gray-600">
              Pour les questions fréquentes (organisation, tarifs, crédit d’impôt…),{" "}
              <Link href="/faq" className="underline text-[#0d4772] hover:text-[#0d2446]">
                consultez la FAQ
              </Link>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {pricing && (
        <section aria-labelledby="service-pricing" className="site-page-section border-y bg-[#f2f7fb]">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:items-center">
            <div>
              <h2 id="service-pricing" className="text-2xl font-bold text-[#1E293B]">{pricing.title}</h2>
              <p className="mt-3 text-3xl font-extrabold text-[#0d2446]">{pricing.amount}</p>
              {pricing.afterCredit && (
                <p className="mt-2 text-gray-700">Soit {pricing.afterCredit} après crédit d’impôt de 50 %, sous réserve d’éligibilité et des plafonds disponibles.</p>
              )}
            </div>
            <div className="space-y-3 leading-relaxed text-gray-700">
              {pricing.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <Link href={quoteHref} className="inline-flex font-semibold text-[#0d4772] underline underline-offset-4">Recevoir mon devis personnalisé</Link>
            </div>
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section aria-label="Préparer votre intervention" className="site-page-section">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
            {sections.map(({ title: sectionHeading, paragraphs, items }) => (
              <article key={sectionHeading} className="site-page-card p-5 sm:p-8">
                <h2 className="text-2xl font-bold text-[#1E293B]">{sectionHeading}</h2>
                <div className="mt-4 space-y-3 leading-relaxed text-gray-700">
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                {items && <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700">{items.map((item) => <li key={item}>{item}</li>)}</ul>}
              </article>
            ))}
          </div>
        </section>
      )}

      <InterventionAreaSection />

      {questions.length > 0 && (
        <section aria-labelledby="service-questions" className="site-page-section border-t">
          <div className="mx-auto max-w-6xl px-6">
            <h2 id="service-questions" className="text-2xl font-bold text-[#1E293B]">Vos questions avant de réserver</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {questions.map(({ question, answer }) => (
                <article key={question} className="site-page-card p-5">
                  <h3 className="font-bold text-[#1E293B]">{question}</h3>
                  <p className="mt-2 leading-relaxed text-gray-700">{answer}</p>
                </article>
              ))}
            </div>
            <h2 className="mt-8 text-lg font-bold text-[#1E293B]">Nos autres prestations à domicile</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {homeQuoteServices.filter((service) => service.slug !== quoteService).map((service) => (
                <li key={service.slug}>
                  <Link className="font-semibold text-[#0d4772] underline underline-offset-4" href={`/services/particuliers/${service.slug}`}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="site-page-section border-t bg-[#f2f7fb]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.h2 {...fadeUp} className="text-3xl font-bold text-[#1E293B]">
            Besoin d’un devis pour votre domicile ?
          </motion.h2>
          <motion.p {...fadeUp} className="mt-3 text-gray-700">
            Réponse rapide, planning clair, suivi sérieux — Luméa Services.
          </motion.p>
          <motion.div {...fadeUp} className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={quoteHref}
              className="site-page-button"
            >
              Obtenir un devis
            </Link>
            <a href="tel:0673258816" className="site-page-button-secondary">Appeler le 06 73 25 88 16</a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

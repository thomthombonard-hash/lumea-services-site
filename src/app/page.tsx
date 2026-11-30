import InterventionAreaSection from "@/components/InterventionAreaSection";
import { HomeQuoteStart, QuickContactForm } from "@/components/HomeForms";
import JsonLd from "@/components/JsonLd";
import { homeStructuredData, pageMetadata } from "@/lib/siteSeo";
import Image from "next/image";
import Link from "next/link";
import LumeaIcon from "@/components/LumeaIcon";
import { homeQuoteServices } from "@/lib/homeQuoteServices";

export const metadata = pageMetadata(
  "/",
  "Ménage à domicile à La Flèche et alentours | Luméa Services",
  "Ménage à 31 € TTC/h et vitres à 34 € TTC/h à La Flèche, dans un rayon de 20 km et à Sablé-sur-Sarthe. Devis gratuit, agence locale à votre écoute.",
  "/brand/lumea-home-hero.webp",
);

const sectionWidth = "mx-auto w-full max-w-[92rem] px-5 sm:px-10 xl:px-16";
const sectionTitle = "text-[clamp(2rem,3.15vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0d1c35]";
const secondaryLink = "inline-flex items-center gap-2 font-bold text-[#0d2446] underline-offset-4 hover:underline";
const callButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#0d2446] bg-white px-4 py-2 font-bold text-[#0d2446] transition hover:bg-[#e7f1f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2446]";
const servicePhotos: Record<(typeof homeQuoteServices)[number]["slug"], string> = {
  menage: "/brand/lumea-menage.webp",
  vitrerie: "/brand/lumea-vitrerie.webp",
  nettoyage: "/brand/lumea-grand-nettoyage.webp",
};

const serviceSteps = [
  {
    title: "Vous nous parlez de votre besoin",
    description: "Ménage régulier, vitres ou grand nettoyage : dites-nous ce que vous souhaitez, par téléphone ou en ligne.",
  },
  {
    title: "On prépare votre devis",
    description: "Nous précisons les tâches, la durée estimée et les conditions d’intervention. Une visite peut être organisée pour chiffrer votre besoin.",
  },
  {
    title: "On organise la première intervention",
    description: "Une fois le devis accepté, nous convenons avec vous d’un créneau adapté.",
  },
  {
    title: "Votre agence assure le suivi",
    description: "Si vos besoins ou vos horaires changent, vous pouvez faire le point avec votre interlocuteur à La Flèche.",
  },
];

const localAgency = {
  reviews: "https://www.pagesjaunes.fr/pros/64449237",
  directions: "https://www.google.com/maps/dir/?api=1&destination=4%20rue%20Fontevrault%2C%2072200%20La%20Fl%C3%A8che",
};

const commitments = [
  { icon: "team", title: "Des équipes formées", text: "Des intervenants recrutés et accompagnés par Luméa." },
  { icon: "quote", title: "Un devis sans engagement", text: "Un devis gratuit, adapté à votre logement et à vos besoins." },
  { icon: "pin", title: "Une agence à La Flèche", text: "Un interlocuteur local pour organiser et suivre vos prestations." },
  { icon: "credit", title: "50 % de crédit d’impôt", text: "Avance immédiate disponible, sous réserve d’éligibilité." },
] as const;

const homeQuestions = [
  {
    question: "Puis-je demander un ménage ponctuel ?",
    answer: "Oui. Vous pouvez demander un passage ponctuel ou des interventions régulières, selon vos besoins et les disponibilités. Pour un logement très encrassé ou un déménagement, nous préparons un devis de grand nettoyage adapté.",
  },
  {
    question: "Que se passe-t-il après ma demande de devis ?",
    answer: "L’agence vous contacte pour préciser votre besoin. Si une visite est utile pour chiffrer la prestation, nous la convenons avec vous. Vous recevez ensuite un devis gratuit et sans engagement.",
  },
  {
    question: "Combien coûtent le ménage et le nettoyage des vitres ?",
    answer: "Le ménage est proposé à 31 € TTC par heure et le nettoyage de vitres à 34 € TTC par heure, sans supplément. Le grand nettoyage est chiffré sur devis selon le logement et les tâches souhaitées.",
  },
  {
    question: "Qui fournit les produits et le matériel ?",
    answer: "Pour le ménage, vous mettez à disposition vos produits et votre matériel. Pour la vitrerie, Luméa Services fournit les produits et le matériel sans supplément. Les modalités d’un grand nettoyage sont précisées au devis.",
  },
  {
    question: "Luméa Services emploie-t-elle les intervenants ?",
    answer: "Oui. Nous intervenons en mode prestataire : Luméa Services emploie les intervenants et organise les passages. Vous échangez avec l’agence pour le devis, le planning et le suivi, puis recevez la facture des prestations réalisées.",
  },
  {
    question: "Comment savoir si vous intervenez dans ma commune ?",
    answer: "Nous intervenons à La Flèche et dans les communes situées dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe. Indiquez votre code postal dans la demande : l’agence vous confirmera si nous pouvons intervenir à votre adresse.",
  },
];

export default function HomePage() {
  return (
    <main className="lumea-home min-h-screen bg-white text-[#0d1c35]">
      <JsonLd data={homeStructuredData} />
      <section id="hero" className="bg-[#fcfcfb]">
        <div className={`${sectionWidth} grid items-center gap-9 pb-10 pt-12 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1fr)] lg:gap-14 lg:py-20 xl:gap-20 xl:py-24`}>
          <div className="min-w-0">
            <div aria-hidden="true" className="mb-6 h-1.5 w-14 rounded-full bg-[#f3b434] lg:mb-8" />
            <h1 className="max-w-[16ch] text-[clamp(2.15rem,4.1vw,4.4rem)] font-extrabold leading-[1.08] tracking-[-0.045em]">
              Votre ménage à domicile à La Flèche.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#37465b] lg:mt-7 lg:text-xl">
              Retrouvez du temps pour vous avec notre ménage régulier, notre nettoyage de vitres et nos grands nettoyages à <strong>La Flèche</strong> et dans les communes situées dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe.
            </p>
            <HomeQuoteStart />
            <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a href="tel:0673258816" className={`w-full sm:w-auto ${callButton}`}>
                <LumeaIcon name="phone" className="h-5 w-5 shrink-0" /> Nous appeler
              </a>
              <span className="text-sm font-semibold text-[#445267]">06 73 25 88 16</span>
            </div>
          </div>
          <Image
            src="/brand/lumea-home-hero.webp"
            alt=""
            width={1448}
            height={1086}
            priority
            sizes="(min-width: 1472px) 680px, (min-width: 1024px) 48vw, 100vw"
            className="block h-auto w-full rounded-2xl lg:rounded-3xl"
          />
        </div>
      </section>

      <section aria-labelledby="engagements-title" className="border-y border-[#e9dfce] bg-[#fcf3e2]">
        <div className={sectionWidth}>
          <h2 id="engagements-title" className="sr-only">Les engagements Luméa Services</h2>
          <ul className="grid gap-5 py-7 min-[380px]:grid-cols-2 sm:gap-6 sm:py-9 lg:grid-cols-4 lg:divide-x lg:divide-[#e9dfce]">
            {commitments.map(({ icon, title, text }) => (
              <li key={icon} className="min-w-0 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                <LumeaIcon name={icon} className="h-8 w-8 text-[#0d4772] sm:h-10 sm:w-10" />
                {icon === "credit" ? (
                  <a href="#credit-impot" className={`mt-3 ${secondaryLink}`}>{title}</a>
                ) : (
                  <h3 className="mt-3 font-extrabold leading-snug">{title}</h3>
                )}
                <p className="mt-1 max-w-[28ch] text-sm leading-relaxed text-[#445267]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className="bg-[#e7f1f8] py-12 sm:py-16 lg:py-20">
        <div className={sectionWidth}>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 className={sectionTitle}>Nos services pour votre maison</h2>
            <Link href="/services" className={secondaryLink}>Voir tous les services <span aria-hidden="true">→</span></Link>
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#37465b]">
            Entretenir votre maison chaque semaine, faire nettoyer les baies vitrées ou remettre un appartement au propre avant un déménagement : nous préparons une prestation adaptée à votre logement. Choisissez le service qui correspond à votre besoin pour découvrir les tâches proposées et les modalités du devis.
          </p>
          <div className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {homeQuoteServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/particuliers/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#c5d8e8] bg-white transition hover:border-[#7196b5] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d1c35]"
              >
                <div className="relative aspect-square overflow-hidden bg-[#d9e4eb]">
                  <Image
                    src={servicePhotos[service.slug]}
                    alt=""
                    fill
                    sizes="(min-width: 1472px) 440px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-[50%_55%] transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-4 p-5 xl:p-6">
                  <div>
                    <h3 className="text-xl font-extrabold leading-tight">{service.title}</h3>
                    <p className="mt-2 leading-relaxed text-[#445267]">{service.description}</p>
                  </div>
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e7f1f8] text-lg text-[#0d2446] group-hover:bg-[#d3e7f6]">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-pricing-title" className="border-b border-[#e5ebf1] py-12 sm:py-16 lg:py-20">
        <div className={sectionWidth}>
          <h2 id="home-pricing-title" className={sectionTitle}>Des tarifs annoncés avant votre premier passage</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-[#dce4ec] bg-[#f7f9fc] p-5 sm:p-7">
              <h3 className="text-xl font-extrabold">Ménage à domicile</h3>
              <p className="mt-3 text-3xl font-extrabold">31 € TTC<span className="text-base font-semibold"> / heure</span></p>
              <p className="mt-3 leading-relaxed text-[#445267]">Produits et matériel fournis par vos soins. La durée et la fréquence sont précisées au devis, sans supplément sur le tarif annoncé.</p>
              <Link href="/services/particuliers/menage" className={`mt-4 ${secondaryLink}`}>Découvrir le ménage à domicile <span aria-hidden="true">→</span></Link>
            </article>
            <article className="rounded-2xl border border-[#dce4ec] bg-[#f7f9fc] p-5 sm:p-7">
              <h3 className="text-xl font-extrabold">Nettoyage de vitres</h3>
              <p className="mt-3 text-3xl font-extrabold">34 € TTC<span className="text-base font-semibold"> / heure</span></p>
              <p className="mt-3 leading-relaxed text-[#445267]">Produits et matériel de vitrerie fournis par Luméa Services, sans supplément. Nous évaluons la durée selon vos vitrages et leur accessibilité.</p>
              <Link href="/services/particuliers/vitrerie" className={`mt-4 ${secondaryLink}`}>Découvrir la vitrerie <span aria-hidden="true">→</span></Link>
            </article>
            <article className="rounded-2xl border border-[#dce4ec] bg-[#f7f9fc] p-5 sm:p-7">
              <h3 className="text-xl font-extrabold">Grand nettoyage</h3>
              <p className="mt-3 text-3xl font-extrabold">Sur devis</p>
              <p className="mt-3 leading-relaxed text-[#445267]">Un chiffrage personnalisé selon la surface, l’état du logement et les tâches convenues. Décrivez votre besoin et joignez des photos si possible.</p>
              <Link href="/services/particuliers/nettoyage" className={`mt-4 ${secondaryLink}`}>Préparer un grand nettoyage <span aria-hidden="true">→</span></Link>
            </article>
          </div>
          <p className="mt-5 max-w-3xl leading-relaxed text-[#445267]">Pour les prestations éligibles, le crédit d’impôt peut représenter 50 % des dépenses retenues, selon votre situation et les plafonds disponibles. <a href="#credit-impot" className="font-bold underline underline-offset-4">Comprendre le crédit d’impôt et l’avance immédiate</a>.</p>
        </div>
      </section>

      <section aria-labelledby="home-steps-title" className="border-b border-[#e5ebf1] py-12 sm:py-16 lg:py-20">
        <div className={sectionWidth}>
          <h2 id="home-steps-title" className={sectionTitle}>Comment ça se passe ?</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
            {serviceSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-[#d8e3ec] pt-5">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fcf3e2] font-extrabold">{index + 1}</span>
                <div>
                  <h3 className="text-lg font-extrabold">{step.title}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-[#445267]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <InterventionAreaSection />

      <section id="presentation" className="bg-[#fcf3e2] py-12 sm:py-16 lg:py-20">
        <div className={`${sectionWidth} grid items-center gap-8 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <h2 className={sectionTitle}>Pourquoi choisir Luméa Services ?</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#37465b]">
              Luméa Services est une entreprise indépendante de services à la personne, installée au 4 rue Fontevrault à La Flèche. Nous organisons les interventions avec vous et restons disponibles à l’agence pour en assurer le suivi.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-[#37465b]">
              Vous nous indiquez les pièces à entretenir, vos priorités et les particularités de votre domicile. Nous définissons ensuite le temps prévu et les modalités du passage, à La Flèche ou dans les communes situées dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe, selon votre adresse.
            </p>
            <ul className="mt-6 space-y-3 text-[#263348]">
              <li className="flex items-start gap-3"><LumeaIcon name="team" className="mt-0.5 h-5 w-5 shrink-0 text-[#0d4772]" /> Des intervenants employés par Luméa, accompagnés dans leur travail.</li>
              <li className="flex items-start gap-3"><LumeaIcon name="quote" className="mt-0.5 h-5 w-5 shrink-0 text-[#0d4772]" /> Des prestations régulières ou ponctuelles, selon vos besoins.</li>
              <li className="flex items-start gap-3"><LumeaIcon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-[#0d4772]" /> Un interlocuteur à l’agence pour adapter vos passages.</li>
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="tel:0673258816" className={callButton}>
                <LumeaIcon name="phone" className="h-5 w-5 shrink-0" /> Appeler l’agence
              </a>
              <Link href="/a-propos" className={secondaryLink}>Découvrir Luméa <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#eadfd1] lg:rounded-3xl">
            <Image src="/brand/lumea-agence-appel.webp" alt="" fill sizes="(min-width: 1472px) 640px, (min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_45%]" />
          </div>
        </div>
      </section>

      <section id="avis-clients" className="border-b border-[#e5ebf1] bg-[#f7f9fc] py-12 sm:py-16 lg:py-20">
        <div className={sectionWidth}>
          <h2 className={sectionTitle}>Ce que disent nos clients</h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-6">
            <div className="rounded-2xl border border-[#dce4ec] bg-white p-5 sm:p-7">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <strong className="text-4xl leading-none">5<span className="text-xl">/5</span></strong>
                <span aria-hidden="true" className="text-xl tracking-wide text-[#a86700]">★★★★★</span>
              </p>
              <p className="mt-3 text-[#37465b]">29 avis Google, selon la fiche PagesJaunes consultée le 24 novembre 2026.</p>
              <a href={localAgency.reviews} className={`mt-4 ${secondaryLink}`}>Consulter les avis <span aria-hidden="true">↗</span></a>
            </div>
            <figure className="flex flex-col justify-between rounded-2xl border border-[#dce4ec] bg-white p-5 sm:p-7">
              <blockquote cite={localAgency.reviews} className="text-lg font-semibold leading-relaxed text-[#263348]">
                « L’équipe est arrivée à l’heure, super souriante et vraiment professionnelle. »
              </blockquote>
              <figcaption className="mt-5 text-sm text-[#445267]">Extrait d’un avis PagesJaunes du 11 mars 2026 · Ménage à domicile</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="credit-impot" className="scroll-mt-6 bg-[#e7f1f8] py-12 sm:py-16 lg:py-20">
        <div className={`${sectionWidth} grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:gap-12`}>
          <div>
            <h2 className={sectionTitle}>Crédit d’impôt et Avance immédiate</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#37465b]">
              Les prestations éligibles peuvent ouvrir droit à un crédit d’impôt de 50 %, dans les limites et conditions du dispositif. Avec l’Avance immédiate de l’Urssaf, une fois le service activé, vous réglez directement votre reste à charge.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-[#37465b]">
              L’avance immédiate est un service optionnel et gratuit de l’Urssaf. L’agence peut vous accompagner dans l’inscription ; vous devez ensuite activer votre compte. L’avantage fiscal concerne les prestations éligibles à votre domicile et dépend de votre situation : il ne s’applique pas automatiquement à toute remise en état ou à un logement donné en location.
            </p>
            <Link href="/faq" className={`mt-5 ${secondaryLink}`}>Consulter la FAQ <span aria-hidden="true">→</span></Link>
          </div>
          <div className="rounded-2xl border border-[#c5d8e8] bg-white p-5 sm:p-7">
            <h3 className="text-xl font-extrabold">Besoin d’aide pour l’activer ?</h3>
            <p className="mt-2 leading-relaxed text-[#445267]">Indiquez-le lors de votre demande. L’agence peut vous expliquer les démarches.</p>
            <Link href="/contact#prenom" className={`mt-4 ${secondaryLink}`}>Poser une question à l’agence <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className={`${sectionWidth} grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.66fr)] lg:gap-12`}>
          <div>
            <h2 className={sectionTitle}>Vos questions avant de commencer</h2>
            <div className="mt-6 divide-y divide-[#dce4ec] border-y border-[#dce4ec]">
              {homeQuestions.map(({ question, answer }) => (
                <details key={question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                    {question}
                    <span aria-hidden="true" className="text-xl leading-none group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden text-xl leading-none group-open:inline">−</span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[#445267]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[#e9dfce] bg-[#fcf3e2] p-5 sm:p-7 lg:mt-2">
            <h2 className="text-2xl font-extrabold tracking-tight">Qui peut m’aider ?</h2>
            <p className="mt-3 leading-relaxed text-[#37465b]">Perte d’autonomie, sortie d’hospitalisation ou besoin d’aide au quotidien ? Trouvez les bons interlocuteurs près de chez vous.</p>
            <Link href="/qui-peut-maider" className={`mt-5 ${secondaryLink}`}>Découvrir l’outil <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f2f7fb] py-14 sm:py-20 lg:py-24">
        <div className={`${sectionWidth} grid items-start gap-9 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-16`}>
          <div>
            <h2 className={sectionTitle}>Votre agence à La Flèche</h2>
            <address className="mt-5 space-y-3 not-italic text-[#37465b]">
              <p className="font-semibold">4 rue Fontevrault, 72200 La Flèche</p>
              <p><a className={callButton} href="tel:0673258816"><LumeaIcon name="phone" className="h-5 w-5 shrink-0" /> 06 73 25 88 16</a></p>
              <p><a className={secondaryLink} href="mailto:bonard@lumea-services.fr">bonard@lumea-services.fr</a></p>
            </address>
            <p className="mt-4 text-[#445267]">Joignable du lundi au vendredi, de 9 h à 17 h 30.</p>
            <a href={localAgency.directions} className={`mt-5 ${secondaryLink}`}>Itinéraire vers l’agence <span aria-hidden="true">↗</span></a>
          </div>
          <QuickContactForm />
        </div>
      </section>

      <div className={`${sectionWidth} space-y-5 py-12 sm:py-16`}>
        <section id="recrutement" className="rounded-2xl border border-[#dce4ec] px-5 py-6 sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Rejoindre Luméa Services</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-[#445267]">Une équipe locale à taille humaine, avec de la formation et du matériel fourni pour vos interventions.</p>
          </div>
          <Link href="/recrutement" className="mt-5 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-[#0d2446] px-4 py-2 font-bold text-[#0d2446] hover:bg-[#e7f1f8] lg:mt-0">
            Voir le recrutement <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}

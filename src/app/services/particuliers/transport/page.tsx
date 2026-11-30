import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import InterventionAreaSection from "@/components/InterventionAreaSection";
import { pageMetadata, serviceBreadcrumb } from "@/lib/siteSeo";

const path = "/services/particuliers/transport";
const quoteHref = "/contact?service=transport#prenom";

export const metadata = pageMetadata(
  path,
  "Accompagnement temporaire à La Flèche | Luméa Services",
  "Une aide pour vos déplacements en cas d’invalidité temporaire à La Flèche et alentours. Accompagnement individuel, depuis ou vers le domicile, sur devis.",
  "/optimized/transport.webp",
);

const questions = [
  {
    question: "Quel véhicule est utilisé ?",
    answer: "Le déplacement est organisé avec un véhicule de Luméa Services, après étude de votre situation, du trajet et de vos conditions de mobilité. Les modalités sont convenues avec l’agence avant votre accord.",
  },
  {
    question: "Peut-on réserver un trajet pour plusieurs clients ?",
    answer: "L’accompagnement présenté ici est individuel. Les transports de groupe ne font pas partie de cette prestation de services à la personne.",
  },
  {
    question: "Comment connaître le prix ?",
    answer: "Indiquez les adresses, la date et les horaires, le besoin d’attente et de retour ainsi que l’aide souhaitée. L’agence étudie la faisabilité puis vous transmet un devis précisant le périmètre et le prix de l’accompagnement.",
  },
  {
    question: "Comment préparer ma demande ?",
    answer: "Décrivez simplement le déplacement et l’aide attendue. Évitez d’envoyer un diagnostic, une ordonnance ou des documents médicaux dans le formulaire de contact. L’agence vous recontactera pour préciser les informations utiles à l’organisation.",
  },
];

export default function Page() {
  return (
    <main className="site-page">
      <JsonLd data={serviceBreadcrumb(path, "Accompagnement temporaire à La Flèche")} />
      <section className="site-page-hero">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Fil d’Ariane" className="mb-7 flex flex-wrap gap-2 text-sm">
            <Link href="/" className="underline underline-offset-4">Accueil</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="underline underline-offset-4">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Accompagnement temporaire</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#0d4772]">Une aide pour vos déplacements</p>
              <h1 className="mt-3" style={{ fontSize: "clamp(2.1rem, 3.5vw, 3.5rem)" }}>Accompagnement temporaire à La Flèche</h1>
              <p className="mt-5 text-lg leading-relaxed">Une difficulté temporaire de mobilité complique vos déplacements du quotidien ? Luméa Services étudie avec vous un accompagnement individuel, depuis ou vers votre domicile, dans le cadre de son offre de services à la personne.</p>
              <p className="mt-4 leading-relaxed">Notre agence privilégie La Flèche et les communes dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe. Le trajet, les horaires et l’aide à prévoir sont étudiés avant confirmation.</p>
              <div className="mt-7 flex flex-wrap gap-3"><Link href={quoteHref} className="site-page-button">Étudier mon besoin</Link><a href="tel:0673258816" className="site-page-button-secondary">Appeler l’agence</a></div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e9dfce]">
              <Image src="/optimized/transport.webp" alt="Illustration d’un accompagnement pour accéder à un véhicule" fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover object-[50%_40%]" />
            </div>
          </div>
        </div>
      </section>
      <section className="site-page-section">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          <article className="site-page-card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#0d1c35]">Pour une difficulté temporaire de mobilité</h2>
            <p className="mt-4 leading-relaxed">Cette prestation concerne les personnes ayant momentanément besoin d’aide pour se déplacer, par exemple à la suite d’une immobilisation ou pendant une convalescence. L’agence vérifie avec vous que le besoin correspond à l’accompagnement proposé.</p>
            <p className="mt-4 leading-relaxed">Un accompagnement durable lié à la perte d’autonomie, au handicap ou à une pathologie chronique relève d’un autre cadre. Notre outil peut vous aider à identifier les interlocuteurs adaptés à votre situation.</p>
            <Link href="/qui-peut-maider" className="mt-5 inline-flex font-bold text-[#0d4772] underline underline-offset-4">Trouver les bons interlocuteurs →</Link>
          </article>
          <article className="site-page-card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#0d1c35]">Un déplacement préparé avec vous</h2>
            <p className="mt-4 leading-relaxed">Courses, démarches ou rendez-vous personnels : précisez l’aide concrète souhaitée et les étapes du déplacement. Le passage s’organise à partir de votre domicile ou pour vous y ramener.</p>
            <p className="mt-4 leading-relaxed">Nous faisons le point sur les adresses, les horaires, le temps d’attente éventuel, le retour et les conditions d’accès au véhicule. Lorsqu’un transport sanitaire ou un accompagnement spécialisé est nécessaire, adressez-vous au professionnel compétent.</p>
          </article>
        </div>
      </section>
      <section className="site-page-section border-y border-[#dce4ec] bg-[#f2f7fb]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-2">
          <div><h2 className="text-2xl font-bold text-[#0d1c35]">Comment organiser un accompagnement ?</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed"><li>Vous décrivez le déplacement, la date souhaitée et l’aide nécessaire.</li><li>L’agence étudie les conditions d’intervention et les disponibilités.</li><li>Vous recevez un devis et les modalités prévues avant de donner votre accord.</li></ol>
          </div>
          <div><h2 className="text-2xl font-bold text-[#0d1c35]">Services à la personne et crédit d’impôt</h2>
            <p className="mt-4 leading-relaxed">Cet accompagnement s’inscrit dans une offre globale comprenant des services réalisés à domicile. Le crédit d’impôt sur les prestations hors domicile est soumis à des conditions supplémentaires.</p>
            <p className="mt-4 leading-relaxed">Selon les conditions applicables depuis 2026, il faut notamment que le même prestataire réalise aussi un service éligible à votre domicile pendant l’année et que les dépenses éligibles hors domicile ne dépassent pas celles réalisées à domicile. Les autres conditions et plafonds du dispositif restent applicables.</p>
            <p className="mt-4 leading-relaxed">Nous faisons le point avec vous sur les prestations concernées. Le simple fait de réserver un déplacement ne garantit pas un crédit d’impôt.</p>
            <a href="https://www.servicesalapersonne.gouv.fr/je-suis-un-organisme-de-sap/les-obligations-reglementaires-des-organismes-de-services-la-personne" className="mt-5 inline-flex font-semibold text-[#0d4772] underline underline-offset-4">Consulter les conditions officielles</a>
          </div>
        </div>
      </section>
      <section className="site-page-section">
        <div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-3xl font-bold text-[#0d1c35]">Vos questions avant de nous contacter</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">{questions.map(({ question, answer }) => <article key={question} className="site-page-card p-6"><h3 className="text-lg font-bold text-[#0d1c35]">{question}</h3><p className="mt-3 leading-relaxed">{answer}</p></article>)}</div>
          <Link href={quoteHref} className="site-page-button mt-8">Décrire mon déplacement à l’agence</Link>
        </div>
      </section>
      <InterventionAreaSection />
    </main>
  );
}

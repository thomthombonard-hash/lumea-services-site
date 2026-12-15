import { pageMetadata } from "@/lib/siteSeo";
import ServiceTemplate from "@/components/ServiceTemplate";

const title = "Ménage à domicile à La Flèche";
const path = "/services/particuliers/menage";

export const metadata = pageMetadata(
  path,
  "Femme de ménage à La Flèche à 31 € TTC/h | Luméa Services",
  "Ménage régulier ou ponctuel à La Flèche. Deux heures coûtent 62 € TTC. Vous fournissez les produits et le matériel. Devis gratuit auprès de notre agence.",
  "/optimized/ménage.webp",
);

export default function Page() {
  return (
    <ServiceTemplate
      audience="Particuliers"
      title={title}
      path={path}
      quoteService="menage"
      subtitle="Vous cherchez une femme de ménage à La Flèche ? Comptez 31 € TTC de l’heure, soit 62 € TTC pour deux heures. Vous fournissez les produits et le matériel. Notre agence organise les passages selon vos priorités."
      locationLine="La Flèche, ses alentours à 20 km et Sablé-sur-Sarthe, selon votre adresse"
      img="/optimized/ménage.webp"
      imgAlt="Ménage à domicile à La Flèche"
      introduction="Cuisine, salle de bain, pièces de vie ou chambres : nous définissons ensemble les tâches à réaliser et les priorités de chaque passage. Votre aide ménagère intervient dans le cadre de la prestation convenue avec l’agence."
      bullets={[
        "Aspiration et lavage des sols, avec des produits adaptés aux revêtements",
        "Dépoussiérage des meubles et surfaces accessibles",
        "Nettoyage du plan de travail, de l’évier et des surfaces de la cuisine prévues au devis",
        "Entretien de la salle de bain : lavabo, douche ou baignoire, robinetterie et miroirs",
        "Nettoyage des toilettes et des points de contact convenus",
        "Tâches complémentaires définies à l’avance selon le temps disponible",
      ]}
      details={[
        "Vous souhaitez privilégier les sanitaires, les sols ou une pièce en particulier ? Nous préparons une intervention adaptée à votre logement et au temps prévu, plutôt qu’une liste de tâches identique pour tous.",
        "Le nettoyage des vitres et les remises en état approfondies peuvent faire l’objet d’une prestation dédiée. Signalez ces besoins au moment du devis pour prévoir le matériel et le temps nécessaires.",
      ]}
      steps={[
        "Vous nous indiquez votre commune, les pièces à entretenir et la fréquence souhaitée.",
        "Nous évaluons avec vous le temps nécessaire ; une visite peut être organisée si elle est utile au chiffrage.",
        "Vous recevez un devis gratuit, puis nous convenons du créneau et des modalités d’accès au logement.",
        "L’agence assure le suivi : vous pouvez nous signaler une nouvelle priorité ou un changement d’organisation.",
      ]}
      pricing={{
        title: "Quel est le tarif du ménage à domicile ?",
        amount: "31 € TTC / heure",
        afterCredit: "15,50 € / heure",
        paragraphs: [
          "Le tarif du ménage est de 31 € TTC par heure, sans supplément. La durée et la fréquence des passages sont précisées dans votre devis.",
          "Les produits d’entretien et le matériel sont à fournir par vos soins. Nous faisons le point avec vous avant le premier passage sur ce qui sera nécessaire : aspirateur, équipement de lavage des sols, chiffons et produits adaptés à votre logement.",
        ],
      }}
      sections={[
        {
          title: "Un entretien régulier à votre rythme",
          paragraphs: [
            "Pour deux heures par semaine, vous pouvez par exemple donner la priorité à la cuisine et à la salle de bain, puis alterner entre les chambres et le séjour. Nous vérifions avec vous ce qui tient dans le créneau selon la taille de votre logement.",
            "Pour les interventions régulières, nous recueillons vos habitudes et consignes : surfaces fragiles, produits à utiliser, pièces prioritaires ou présence d’animaux. Ces informations servent à préparer les passages et à faciliter le suivi.",
          ],
        },
        {
          title: "Un ménage ponctuel lorsque vous en avez besoin",
          paragraphs: [
            "Avant de recevoir vos proches, après une période chargée ou pour reprendre l’entretien du logement, vous pouvez demander un passage ponctuel. Nous faisons le point sur les tâches réalisables dans le créneau prévu.",
            "Si le logement nécessite un nettoyage en profondeur, précisez son état lors du premier échange. Nous pourrons vous orienter vers un grand nettoyage et établir un devis correspondant au travail à effectuer.",
          ],
        },
        {
          title: "Préparer le premier passage",
          paragraphs: [
            "Mettez à disposition le matériel et les produits convenus, et indiquez où ils sont rangés. Des surfaces dégagées permettent de consacrer davantage de temps au nettoyage.",
            "Votre présence n’est pas nécessairement requise pendant toute l’intervention. Nous convenons ensemble des modalités d’accès, des consignes et de la remise des clés si vous choisissez cette solution.",
          ],
        },
        {
          title: "Une agence de proximité à La Flèche",
          paragraphs: [
            "Notre agence est située au 4 rue Fontevrault à La Flèche. Nous organisons également des interventions dans les communes situées dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe, selon votre adresse et les possibilités du planning.",
            "Vous cherchez une femme de ménage ou une aide ménagère à domicile ? Avec Luméa Services, votre demande, l’organisation des passages et le suivi sont gérés par l’agence. Contactez-nous pour vérifier votre secteur et préparer votre devis.",
          ],
        },
      ]}
      questions={[
        {
          question: "Quel budget prévoir pour deux heures de ménage par semaine ?",
          answer: "À 31 € TTC de l’heure, un passage de deux heures coûte 62 € TTC. Comptez 248 € TTC pour quatre passages ou 310 € TTC pour cinq, avant tout avantage fiscal.",
        },
        {
          question: "Puis-je réserver un seul passage de ménage ?",
          answer: "Oui. Un passage ponctuel est possible selon les disponibilités. Décrivez les pièces et les tâches à prévoir afin que nous vous proposions une durée adaptée.",
        },
        {
          question: "Que faut-il préciser pour obtenir un devis de ménage ?",
          answer: "Indiquez votre commune, la surface approximative, le nombre de pièces et de salles d’eau, les tâches prioritaires et la fréquence souhaitée. Précisez aussi vos contraintes horaires et les particularités du logement.",
        },
        {
          question: "Qui fournit les produits et le matériel ?",
          answer: "Pour le ménage, vous fournissez les produits et le matériel. Nous précisons avec vous ce qui est nécessaire avant la première intervention et relevons les précautions à respecter pour vos surfaces.",
        },
        {
          question: "Combien d’heures de ménage faut-il prévoir ?",
          answer: "La durée dépend de la surface, de l’état du logement, du nombre de pièces et des tâches souhaitées. Nous l’estimons avec vous lors du devis : une même surface peut demander un temps différent selon les besoins.",
        },
        {
          question: "Que faire si je suis absent ou si mes besoins changent ?",
          answer: "Prévenez l’agence dès que vous connaissez le changement. Nous faisons le point avec vous sur les passages concernés, l’accès au logement et les adaptations possibles du planning.",
        },
        {
          question: "Dois-je employer directement l’aide ménagère ?",
          answer: "Non. Luméa Services intervient en mode prestataire : l’entreprise emploie les intervenants et organise la prestation. Vous êtes client de l’agence et recevez une facture pour les interventions réalisées.",
        },
      ]}
    />
  );
}

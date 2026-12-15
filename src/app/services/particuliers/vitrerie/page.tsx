import { pageMetadata } from "@/lib/siteSeo";
import ServiceTemplate from "@/components/ServiceTemplate";

const title = "Nettoyage de vitres à La Flèche";
const path = "/services/particuliers/vitrerie";

export const metadata = pageMetadata(
  path,
  "Nettoyage de vitres à La Flèche à 34 € TTC/h | Luméa Services",
  "Fenêtres, baies vitrées et vérandas à La Flèche. Lavage à 34 € TTC de l’heure, produits et matériel compris. Devis gratuit selon les surfaces et les accès.",
  "/optimized/vitrepart.webp",
);

export default function Page() {
  return (
    <ServiceTemplate
      audience="Particuliers"
      title={title}
      path={path}
      quoteService="vitrerie"
      subtitle="Nous nettoyons vos fenêtres, baies vitrées et vérandas à 34 € TTC de l’heure, produits et matériel compris. Pour un devis gratuit, indiquez le nombre de vitrages et les faces à laver."
      locationLine="La Flèche, ses alentours à 20 km et Sablé-sur-Sarthe, selon votre adresse"
      img="/optimized/vitrepart.webp"
      imgAlt="Nettoyage de vitres pour particuliers"
      introduction="Nous préparons la prestation en fonction de vos vitrages et de leurs conditions d’accès. Le devis précise les surfaces à traiter et les travaux convenus pour vos fenêtres, portes-fenêtres, baies vitrées ou vérandas accessibles."
      bullets={[
        "Nettoyage des vitrages de fenêtres et portes-fenêtres",
        "Lavage des baies coulissantes et grandes surfaces vitrées accessibles",
        "Nettoyage des vitres de vérandas et verrières selon leur configuration",
        "Faces intérieures et extérieures prévues au devis, selon l’accessibilité",
        "Encadrements et feuillures si leur nettoyage est inclus dans la prestation convenue",
        "Intervention ponctuelle ou passages réguliers organisés avec l’agence",
      ]}
      details={[
        "Les traces de doigts, les salissures du quotidien et les marques sur les vitrages sont traitées avec des produits et des outils adaptés. Signalez les dépôts particuliers, comme la peinture, la colle ou le calcaire, afin que nous évaluions le travail nécessaire.",
        "Les parties en hauteur ou difficiles d’accès sont examinées avant confirmation du devis. La prestation dépend des conditions de sécurité et de l’équipement approprié ; indiquez-nous la configuration réelle de vos fenêtres et vérandas.",
      ]}
      steps={[
        "Vous nous indiquez votre commune, le nombre de vitrages, leurs dimensions approximatives et leur accessibilité.",
        "Nous précisons les faces à nettoyer et les éventuels encadrements ou feuillures ; des photos ou une visite peuvent compléter le chiffrage.",
        "Vous recevez un devis gratuit à 34 € TTC par heure, avec le temps d’intervention estimé.",
        "Après acceptation, nous organisons le passage et les modalités d’accès aux vitrages.",
      ]}
      pricing={{
        title: "Quel est le prix du nettoyage de vitres ?",
        amount: "34 € TTC / heure",
        afterCredit: "17 € / heure",
        paragraphs: [
          "Les produits et le matériel de vitrerie sont fournis par Luméa Services, sans supplément. Le nombre de vitrages, leur taille, leur état et leur accessibilité déterminent la durée estimée au devis.",
          "Vous n’avez pas à acheter de produit ou d’équipement pour notre passage. Nous vous précisons à l’avance les surfaces incluses et les préparatifs utiles dans votre logement.",
        ],
      }}
      sections={[
        {
          title: "Fenêtres, baies vitrées et vérandas",
          paragraphs: [
            "Pour une baie coulissante, comptez les panneaux vitrés et précisez lesquels sont fixes. Par exemple, pour trois panneaux à laver des deux côtés, nous avons six faces à nettoyer. Signalez si la face extérieure donne sur un balcon, une terrasse ou le vide.",
            "Pour une véranda, précisez si votre demande concerne les parois vitrées, les ouvertures ou d’autres éléments. Une toiture vitrée n’est pas incluse automatiquement : son accès et les conditions de sécurité doivent être évalués.",
          ],
        },
        {
          title: "Un passage ponctuel ou un entretien suivi",
          paragraphs: [
            "Vous pouvez demander une intervention avant une réception, lors d’un grand ménage ou lorsque les vitres ont besoin d’être nettoyées. Le lavage de vitres peut aussi être organisé à une fréquence convenue avec l’agence.",
            "L’exposition aux intempéries, la proximité d’une route et l’usage des pièces peuvent influencer vos besoins. Nous faisons le point avec vous pour choisir une organisation adaptée, selon les disponibilités.",
          ],
        },
        {
          title: "Préparer votre logement avant notre passage",
          paragraphs: [
            "Dégagez autant que possible les abords des fenêtres, les appuis et l’accès aux baies. Signalez les meubles difficiles à déplacer, les objets fragiles ou les ouvrants qui nécessitent une manipulation particulière.",
            "Indiquez les modalités d’accès aux faces extérieures et aux pièces concernées. Nous apportons les produits et le matériel ; les contraintes éventuelles sont discutées avant l’intervention.",
          ],
        },
        {
          title: "Votre interlocuteur pour la vitrerie à La Flèche",
          paragraphs: [
            "Luméa Services organise le nettoyage de vitres des particuliers depuis son agence de La Flèche, avec des interventions dans les communes situées dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe selon les adresses et le planning.",
            "Vous pouvez associer ce besoin à une demande de ménage ou de grand nettoyage. Nous distinguons les tâches et les tarifs dans votre devis pour que vous sachiez ce qui sera réalisé.",
          ],
        },
      ]}
      questions={[
        {
          question: "Nettoyez-vous les deux côtés des vitres ?",
          answer: "Oui, lorsque l’accès le permet et que les deux faces sont prévues au devis. Signalez les vitrages à l’étage, les ouvertures fixes et toute difficulté d’accès lors de votre demande.",
        },
        {
          question: "Les produits et le matériel sont-ils compris ?",
          answer: "Oui. À 34 € TTC par heure, Luméa Services fournit les produits et le matériel nécessaires au nettoyage de vitres, sans supplément.",
        },
        {
          question: "Les encadrements et les feuillures sont-ils nettoyés ?",
          answer: "Ils peuvent être inclus dans le devis. Précisez votre demande afin que nous prévoyions le temps nécessaire en plus du nettoyage des surfaces vitrées.",
        },
        {
          question: "Intervenez-vous sur toutes les vitres en hauteur ?",
          answer: "Nous vérifions l’accessibilité et les conditions de sécurité avant de confirmer la prestation. Envoyez-nous des photos et précisez la hauteur, le type d’ouverture et l’accès extérieur : toutes les configurations ne peuvent pas être prises en charge.",
        },
        {
          question: "Puis-je programmer plusieurs passages dans l’année ?",
          answer: "Oui, nous pouvons prévoir des passages réguliers selon vos besoins et les disponibilités. La fréquence est convenue avec l’agence, tout comme le périmètre de chaque intervention.",
        },
        {
          question: "Comment demander un devis pour des baies vitrées ou une véranda ?",
          answer: "Donnez les dimensions approximatives, le nombre de panneaux et les faces à nettoyer. Une photo d’ensemble aide à voir les parties fixes et les accès. Précisez aussi si vous souhaitez faire nettoyer les rails ou les encadrements.",
        },
      ]}
    />
  );
}

import { pageMetadata } from "@/lib/siteSeo";
import ServiceTemplate from "@/components/ServiceTemplate";

const title = "Grand nettoyage de maison et d’appartement à La Flèche";
const path = "/services/particuliers/nettoyage";

export const metadata = pageMetadata(
  path,
  `${title} | Luméa Services`,
  "Nettoyage approfondi de maison ou d’appartement après déménagement ou travaux à La Flèche et ses environs. Demandez un devis gratuit.",
  "/optimized/gros.webp",
);

export default function Page() {
  return (
    <ServiceTemplate
      audience="Particuliers"
      title={title}
      path={path}
      quoteService="nettoyage"
      subtitle="Un déménagement, des travaux terminés ou un logement qui a besoin d’un nettoyage approfondi ? Luméa Services prépare une intervention sur devis à La Flèche et dans les communes situées dans un rayon de 20 km, ainsi qu’à Sablé-sur-Sarthe, en fonction de l’état des lieux et des tâches à réaliser."
      locationLine="La Flèche, ses alentours à 20 km et Sablé-sur-Sarthe, selon votre adresse"
      img="/optimized/gros.webp"
      imgAlt="Grand nettoyage et remise en état"
      introduction="Un grand nettoyage demande de définir précisément le travail à effectuer. Nous établissons avec vous la liste des pièces, des surfaces et des équipements concernés ; seules les tâches retenues au devis sont incluses."
      bullets={[
        "Retrait des toiles d’araignées et dépoussiérage des surfaces accessibles",
        "Aspiration et lavage des sols selon leurs revêtements",
        "Nettoyage des plinthes, portes, poignées et interrupteurs prévus au devis",
        "Nettoyage approfondi de la cuisine : évier, plan de travail, crédence et placards selon le périmètre convenu",
        "Nettoyage des sanitaires, de la salle de bain et des équipements concernés",
        "Traitement des traces sur les surfaces lavables, après vérification de leur état et de leur compatibilité",
        "Vitrerie, encadrements, feuillures et bouches de VMC accessibles lorsqu’ils sont inclus au devis",
      ]}
      details={[
        "La durée dépend autant de l’état du logement que de sa surface. Une cuisine très encrassée, des placards à nettoyer à l’intérieur ou de nombreuses baies vitrées doivent être signalés pour prévoir une intervention réaliste.",
        "Nous adaptons les méthodes aux matériaux et à l’accessibilité. Certaines traces peuvent être liées à l’usure ou à une dégradation et ne pas disparaître au nettoyage ; nous faisons le point sur les limites de la prestation lors du chiffrage.",
      ]}
      steps={[
        "Vous décrivez le logement, son état actuel, votre commune et la date souhaitée, avec des photos si possible.",
        "Nous précisons les tâches, les accès et les contraintes ; une visite est organisée lorsque les informations ne permettent pas de chiffrer correctement.",
        "Vous recevez un devis personnalisé précisant le périmètre et les conditions de l’intervention.",
        "Une fois le devis accepté, nous organisons le passage et les préparatifs nécessaires.",
      ]}
      pricing={{
        title: "Un grand nettoyage chiffré pour votre logement",
        amount: "Sur devis gratuit",
        paragraphs: [
          "Le prix tient compte de la surface, du niveau d’encrassement, des tâches retenues et des conditions d’accès. Le devis précise également les modalités de fourniture des produits et du matériel.",
          "Si le devis est établi à partir de votre description et de photos, ces informations servent de base au chiffrage. Si la situation sur place diffère, nous vous expliquons les adaptations nécessaires et vous proposons un accord sur leur coût avant de réaliser des travaux supplémentaires.",
        ],
      }}
      taxNote="L’éligibilité dépend de la nature des tâches et de la situation du logement. Une remise en état spécialisée de chantier ou une intervention commandée par un bailleur pour un bien donné en location ne bénéficie pas automatiquement des avantages des services à la personne. Nous précisons le cadre de votre demande au devis."
      sections={[
        {
          title: "Avant ou après un déménagement",
          paragraphs: [
            "Vous quittez votre logement ou vous préparez votre installation ? Nous pouvons chiffrer le nettoyage d’une maison ou d’un appartement, en précisant ce qui doit être vidé ou dégagé avant le passage.",
            "Pour une préparation d’état des lieux, indiquez la date de remise des clés et les points à traiter : cuisine, sanitaires, sols, placards ou vitres. L’intervention porte sur les tâches convenues ; elle ne remplace pas les réparations ou travaux nécessaires.",
          ],
        },
        {
          title: "Après des travaux ou une longue absence",
          paragraphs: [
            "Les travaux terminés peuvent laisser des poussières sur les sols, les meubles et les surfaces accessibles. Décrivez la nature du chantier et les résidus présents afin que nous évaluions la prestation adaptée.",
            "Les gravats, déchets de chantier, produits dangereux ou situations nécessitant un traitement spécialisé doivent être signalés. Leur prise en charge n’est pas incluse automatiquement dans un nettoyage de logement et dépend du périmètre accepté au devis.",
          ],
        },
        {
          title: "Une cuisine ou une salle de bain à reprendre en profondeur",
          paragraphs: [
            "Un grand nettoyage peut concerner seulement certaines pièces. Nous pouvons prévoir le dégraissage des surfaces compatibles en cuisine, le nettoyage des placards convenus ou le traitement des dépôts sur les équipements sanitaires.",
            "Indiquez les surfaces fragiles et les équipements concernés. Pour nettoyer l’intérieur des placards, leur contenu doit être retiré selon les modalités convenues avant notre passage.",
          ],
        },
        {
          title: "Préparer l’intervention et votre demande de devis",
          paragraphs: [
            "Communiquez la surface, le nombre de pièces, l’étage, les possibilités de stationnement et les conditions d’accès. Des photos d’ensemble et des détails des zones les plus encrassées nous aident à évaluer le travail.",
            "Avant l’intervention, convenons des clés, des objets à déplacer, de la disponibilité de l’eau et de l’électricité et des surfaces à dégager. L’agence de La Flèche reste votre interlocuteur pour organiser le passage et répondre à vos questions.",
          ],
        },
      ]}
      questions={[
        {
          question: "Pouvez-vous intervenir avant un état des lieux ?",
          answer: "Oui, selon les disponibilités. Précisez la date de remise des clés, la surface, l’état actuel du logement et les tâches souhaitées. Nous vous indiquons ce qui peut être prévu au devis.",
        },
        {
          question: "Pouvez-vous chiffrer un grand nettoyage sans vous déplacer ?",
          answer: "Selon le logement, une description précise et des photos peuvent suffire. Le devis est alors établi sur ces éléments. Si l’état des lieux est difficile à évaluer ou si la situation diffère sur place, nous faisons le point avec vous avant toute prestation supplémentaire.",
        },
        {
          question: "Le grand nettoyage comprend-il forcément les vitres ?",
          answer: "Non, le périmètre est défini au devis. Si vous souhaitez inclure les vitres, les encadrements ou les feuillures, indiquez leur nombre, leurs dimensions et leur accessibilité lors de votre demande.",
        },
        {
          question: "Faut-il vider le logement avant le passage ?",
          answer: "Cela dépend des tâches prévues. Nous précisons ce qui doit être dégagé, vidé ou déplacé pour accéder aux surfaces. Les placards à nettoyer à l’intérieur doivent notamment être préparés selon les modalités convenues.",
        },
        {
          question: "Le crédit d’impôt s’applique-t-il à tous les grands nettoyages ?",
          answer: "Non. L’avantage fiscal dépend de la nature de la prestation, de son lieu de réalisation et de votre situation. Un entretien ménager éligible à votre domicile se distingue d’une remise en état spécialisée de chantier ou d’une prestation commandée par un bailleur pour un logement donné en location.",
        },
        {
          question: "Pouvez-vous nettoyer seulement une partie de la maison ?",
          answer: "Oui. Vous pouvez demander un devis pour une cuisine, une salle de bain ou plusieurs pièces définies. Nous précisons les tâches prioritaires et les surfaces concernées pour préparer le passage.",
        },
      ]}
    />
  );
}

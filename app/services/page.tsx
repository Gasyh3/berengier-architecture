import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";
import { pageMetadata } from "@/lib/site";

const path = "/services";

export const metadata: Metadata = pageMetadata({
  title: "Services d’architecture d’intérieur",
  description:
    "Services à la carte à Lyon : plan d’état des lieux, plan projet, plans techniques, rendus 3D photoréalistes et permis de construire, pour les particuliers.",
  path
});

export default function ServicesPage() {
  return (
    <ContentPage
      path={path}
      title="Services d’architecture d’intérieur"
      intro={[
        "Pour votre maison ou votre appartement, vous pouvez me confier une étude ciblée ou une rénovation complète.",
        "Chaque prestation est pensée pour clarifier vos choix et sécuriser les étapes du chantier."
      ]}
      sections={[
        {
          title: "EDL — Plan d’état des lieux",
          paragraphs: [
            "Prise de cotes et relevés précis de l’existant, avec des synthèses claires et des livrables prêts à partager. C’est la base technique fiable de tout projet."
          ]
        },
        {
          title: "PRO — Plan projet",
          paragraphs: [
            "Organisation spatiale optimisée, annotations et variantes rapides pour comparer les options d’aménagement avant de vous engager."
          ]
        },
        {
          title: "EXE — Plans techniques",
          paragraphs: [
            "Plans d’exécution détaillés et normalisés, destinés aux équipes chantier, pour que chaque intervenant dispose d’informations précises."
          ]
        },
        {
          title: "3D — Rendus 3D photoréalistes",
          paragraphs: [
            "Des visuels photoréalistes pour se projeter, sécuriser les décisions et convaincre vos clients ou vos investisseurs."
          ]
        },
        {
          title: "PC/DP — Permis de construire et déclaration préalable",
          paragraphs: [
            "Préparation des dossiers et des pièces graphiques nécessaires aux démarches administratives locales."
          ]
        }
      ]}
    />
  );
}

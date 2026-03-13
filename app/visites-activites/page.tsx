import { CardGrid } from "@/components/CardGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Visites & Activités",
  description:
    "Sélection d’idées de visites et d’activités à vivre à Lannion et autour, entre patrimoine, nature et littoral breton.",
  path: "/visites-activites"
});

const activities = [
  {
    title: "Flâner dans le centre ancien",
    text: "Prenez le temps d’observer les façades, de monter les escaliers emblématiques et de suivre le relief urbain."
  },
  {
    title: "Explorer les rives du Léguer",
    text: "À pied ou à vélo, les berges de la rivière révèlent une ville plus végétale, paisible et contemplative."
  },
  {
    title: "Rejoindre la Côte de Granit Rose",
    text: "Perros-Guirec, Trégastel ou Ploumanac’h sont accessibles pour des parenthèses maritimes spectaculaires."
  },
  {
    title: "Visiter les marchés et ateliers",
    text: "Créateurs, producteurs et artisans locaux offrent une lecture sensible du territoire et de ses savoir-faire."
  },
  {
    title: "Marcher sur les sentiers du Trégor",
    text: "Le paysage environnant alterne vallées, bois, mer et villages, parfait pour des balades inspirantes."
  },
  {
    title: "Vivre les saisons culturelles",
    text: "Expositions, concerts, projections et rendez-vous locaux rythment l’année avec une belle proximité."
  }
];

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Expériences"
        title="Des journées à composer selon l’envie: contempler, marcher, goûter, respirer."
        description="Lannion s’adresse autant aux amateurs de patrimoine qu’aux voyageurs en quête de nature, de littoral et d’expériences locales choisies."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeader
          eyebrow="À faire"
          title="Une sélection d’activités pour ressentir la ville et sa région."
          description="Cette page rassemble les expériences qui donnent à Lannion son relief: le cœur historique, la rivière, les marchés, la côte et les grands espaces du Trégor."
        />
        <div className="mt-12">
          <CardGrid items={activities} />
        </div>
      </section>
    </>
  );
}

import { CardGrid } from "@/components/CardGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Innovation",
  description:
    "Lannion, terre d’innovation en Bretagne: télécommunications, numérique, ingénierie et qualité de vie pour entreprendre.",
  path: "/innovation"
});

const innovationCards = [
  {
    title: "Héritage télécom",
    text: "Lannion occupe une place reconnue dans l’histoire française des télécommunications et de la recherche appliquée."
  },
  {
    title: "Écosystème numérique",
    text: "Entreprises, ingénieurs, laboratoires et talents créent un environnement où l’innovation reste connectée au réel."
  },
  {
    title: "Cadre de vie attractif",
    text: "La proximité de la nature, de la mer et d’un centre urbain humain renforce l’attractivité du territoire."
  }
];

export default function InnovationPage() {
  return (
    <>
      <PageHero
        eyebrow="Avenir"
        title="Une ville où l’intelligence technique rencontre l’art de vivre."
        description="Lannion n’est pas seulement une destination de charme. C’est aussi une place forte bretonne de l’innovation, où l’excellence technologique s’inscrit dans un cadre quotidien particulièrement désirable."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeader
          eyebrow="Écosystème"
          title="Penser, concevoir, expérimenter."
          description="Le territoire lannionnais attire depuis longtemps les projets liés au numérique, aux télécoms et aux technologies de pointe, avec un ancrage local très fort."
        />
        <div className="mt-12">
          <CardGrid items={innovationCards} />
        </div>
      </section>
    </>
  );
}

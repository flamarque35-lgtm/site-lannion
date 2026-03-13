import { CardGrid } from "@/components/CardGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Découvrir Lannion",
  description:
    "Parcourez l’histoire, les ruelles et les paysages de Lannion pour comprendre l’identité singulière de cette ville du Trégor.",
  path: "/decouvrir-lannion"
});

const pillars = [
  {
    title: "Un patrimoine à hauteur de regard",
    text: "À Lannion, les détails comptent: encorbellements, pierres anciennes, fenêtres étroites et perspectives sur les places historiques."
  },
  {
    title: "Une ville liée à son fleuve",
    text: "Le Léguer façonne l’atmosphère locale. Ses berges invitent à ralentir, observer la lumière et sentir la respiration du paysage."
  },
  {
    title: "Le Trégor en toile de fond",
    text: "Depuis Lannion, on rejoint facilement des villages de caractère, des chapelles, la côte et les grands horizons bretons."
  }
];

export default function DiscoverPage() {
  return (
    <>
      <PageHero
        eyebrow="Découvrir"
        title="Lannion, une ville d’histoire qui regarde vers la mer."
        description="Le centre ancien, les quais du Léguer et les pentes douces du paysage composent une ville à explorer lentement, appareil photo en main ou carnet de notes dans la poche."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeader
          eyebrow="Identité"
          title="Une élégance discrète, loin du tumulte."
          description="Lannion séduit par sa justesse. Rien n’y semble forcé: les matières, les couleurs, les sons et les rythmes forment un ensemble naturellement harmonieux."
        />
        <div className="mt-12">
          <CardGrid items={pillars} />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Reveal className="rounded-[2.5rem] bg-white/70 p-10 shadow-soft lg:p-14">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-copper">Promenade idéale</p>
              <h2 className="mt-4 font-serif text-4xl text-ink">Du matin au crépuscule</h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-ink/72">
              <p>
                Commencez par les rues anciennes et les maisons à pans de bois, descendez ensuite
                vers les quais, puis laissez-vous porter jusqu’aux points de vue qui ouvrent le
                regard sur la ville.
              </p>
              <p>
                En fin de journée, les terrasses, les vitrines et la lumière du Trégor offrent un
                visage particulièrement délicat de Lannion.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

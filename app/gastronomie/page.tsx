import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Gastronomie",
  description:
    "Découvrez la gastronomie de Lannion: produits de la mer, marchés, tables locales et inspirations gourmandes du Trégor.",
  path: "/gastronomie"
});

const tastes = [
  "Huîtres, coquillages, poissons et crustacés selon les arrivages.",
  "Galettes de blé noir, beurre salé et cidres de caractère.",
  "Légumes bretons, fromages artisanaux et pâtisseries régionales.",
  "Tables contemporaines et adresses sincères au cœur du centre-ville."
];

export default function FoodPage() {
  return (
    <>
      <PageHero
        eyebrow="Art de vivre"
        title="Une gastronomie franche, iodée et généreuse."
        description="Lannion se découvre aussi par le goût: une cuisine de territoire, portée par la mer, les producteurs, les marchés et le sens breton du partage."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeader
            eyebrow="Saveurs"
            title="Le Trégor se raconte à table."
            description="Des petites adresses du centre aux produits ramenés du marché, la gastronomie locale associe précision, simplicité et intensité des goûts."
          />
          <div className="grid gap-5">
            {tastes.map((taste, index) => (
              <Reveal
                key={taste}
                delay={index * 0.08}
                className="rounded-[2rem] border border-ink/10 bg-white/75 p-7 shadow-soft"
              >
                <p className="text-base leading-8 text-ink/75">{taste}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Reveal className="rounded-[2.5rem] bg-ink p-10 text-white shadow-soft lg:p-14">
          <p className="text-sm uppercase tracking-[0.3em] text-dune">Moment signature</p>
          <h2 className="mt-4 font-serif text-4xl">
            Le marché du jeudi, véritable scène gourmande de Lannion.
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/72">
            C’est ici que la ville révèle le mieux son tempérament culinaire: conversations avec les
            producteurs, couleurs des étals, parfums marins et envie immédiate de composer un
            déjeuner breton très simple mais remarquable.
          </p>
        </Reveal>
      </section>
    </>
  );
}

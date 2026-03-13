import { CardGrid } from "@/components/CardGrid";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata, discoverMoments, homeHighlights, practicalInfo } from "@/lib/site";

export const metadata = createMetadata({
  title: "Accueil",
  description:
    "Découvrez Lannion à travers un site premium en français dédié au patrimoine, aux escapades, à la gastronomie et à l’innovation bretonne.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeader
          eyebrow="Essentiel"
          title="Une ville bretonne raffinée, vivante et profondément inspirante."
          description="Lannion révèle une Bretagne à la fois patrimoniale, créative et tournée vers l’avenir. Chaque quartier, chaque rive et chaque table raconte une histoire de caractère."
        />
        <div className="mt-12">
          <CardGrid items={[...homeHighlights]} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="rounded-[2rem] bg-ink p-10 text-white shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-dune">Le rythme local</p>
            <h2 className="mt-4 font-serif text-4xl">
              Le jeudi, le marché fait battre le cœur de la ville.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/72">
              Entre produits de la mer, légumes bretons, fromages affinés et rencontres
              spontanées, il incarne la générosité du Trégor.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] border border-ink/10 bg-white/70 p-10 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-copper">Premier regard</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {discoverMoments.map((item) => (
                <div key={item.title}>
                  <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink/70">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeader
          eyebrow="Séjour"
          title="Tout ce qu’il faut pour préparer une escapade fluide."
          description="Accès, saisons, ambiance générale: quelques repères pour imaginer un séjour à Lannion avec le bon tempo."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {practicalInfo.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.08}
              className="rounded-[2rem] border border-ink/10 bg-white/75 p-8 shadow-soft"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-copper">{item.label}</p>
              <p className="mt-4 text-base leading-8 text-ink/70">{item.value}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

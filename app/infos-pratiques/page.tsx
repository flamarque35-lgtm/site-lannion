import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { createMetadata, practicalInfo } from "@/lib/site";

export const metadata = createMetadata({
  title: "Infos pratiques",
  description:
    "Préparez votre séjour à Lannion avec les informations pratiques essentielles: accès, périodes conseillées, ambiance et organisation.",
  path: "/infos-pratiques"
});

const extras = [
  {
    title: "Se déplacer",
    text: "Le centre se parcourt facilement à pied. Une voiture est utile pour rayonner largement sur la côte et dans le Trégor."
  },
  {
    title: "Séjourner",
    text: "Hôtels de charme, chambres d’hôtes et locations saisonnières permettent des formats de séjour variés."
  },
  {
    title: "Organiser sa visite",
    text: "Privilégiez les matinées pour le patrimoine et le marché, les après-midis pour la rivière, la côte ou les jardins."
  }
];

export default function PracticalPage() {
  return (
    <>
      <PageHero
        eyebrow="Repères"
        title="Les informations clés pour visiter Lannion avec sérénité."
        description="Cette page rassemble des points de repère simples pour organiser un séjour agréable, rythmé et fidèle à l’esprit de la destination."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <SectionHeader
          eyebrow="Préparer"
          title="Des conseils simples pour un séjour fluide."
          description="Lannion se prête aussi bien au week-end qu’au séjour plus long. Le bon équilibre consiste souvent à alterner centre-ville, marchés, nature et escapades côtières."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {practicalInfo.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.08}
              className="rounded-[2rem] border border-ink/10 bg-white/80 p-8 shadow-soft"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-copper">{item.label}</p>
              <p className="mt-4 text-base leading-8 text-ink/72">{item.value}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {extras.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.15 + index * 0.08}
              className="rounded-[2rem] bg-ink p-8 text-white shadow-soft"
            >
              <h3 className="font-serif text-2xl">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-white/72">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

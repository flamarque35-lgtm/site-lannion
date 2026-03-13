import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contactez-nous pour imaginer votre séjour à Lannion ou enrichir ce site premium dédié à la ville et à son territoire.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Imaginer un séjour à Lannion, poser une question, partager une envie."
        description="Cette page propose une base de contact élégante pour un futur site éditorial, touristique ou institutionnel autour de Lannion."
      />
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal className="rounded-[2rem] bg-ink p-10 text-white shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-dune">Écrire</p>
            <h2 className="mt-4 font-serif text-4xl">Une approche éditoriale, touristique ou premium.</h2>
            <div className="mt-8 space-y-5 text-base leading-8 text-white/72">
              <p>Parlez d’un week-end, d’un itinéraire, d’un guide local ou d’un projet de marque territoriale.</p>
              <p>E-mail d’exemple: bonjour@lannion-elegance.fr</p>
              <p>Disponibilité suggérée: du lundi au vendredi, 9h à 18h.</p>
            </div>
          </Reveal>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

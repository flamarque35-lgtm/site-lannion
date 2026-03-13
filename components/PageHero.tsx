import { Reveal } from "@/components/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 bg-sand/70">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <Reveal className="max-w-4xl">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-copper">
            {eyebrow}
          </span>
          <h1 className="mt-6 font-serif text-5xl leading-tight text-ink md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}

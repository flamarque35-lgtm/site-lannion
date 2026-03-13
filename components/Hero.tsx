import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(165,102,63,0.18),transparent_35%,rgba(221,231,226,0.16)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(245,239,230,0.18),transparent_60%)]" />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-32">
        <Reveal className="relative z-10 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-dune">
            Bretagne authentique
          </span>
          <h1 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
            Lannion, l’élégance bretonne entre rivière, granit et innovation.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/72">
            Explorez une ville au caractère rare, où le patrimoine ancien dialogue avec la Côte de
            Granit Rose, la gastronomie locale et l’esprit pionnier des télécoms bretons.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/decouvrir-lannion"
              className="rounded-full bg-sand px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
            >
              Découvrir la ville
            </Link>
            <Link
              href="/visites-activites"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Préparer ses activités
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="grid gap-5">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-dune">Atmosphère</p>
              <p className="mt-4 font-serif text-3xl">Une douceur de vivre rare, à taille humaine.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-dune">À vivre</p>
                <p className="mt-3 text-white/80">
                  Quais, ruelles, marchés, randonnées et échappées vers la mer.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-dune">À ressentir</p>
                <p className="mt-3 text-white/80">
                  Le contraste subtil entre héritage médiéval et culture technologique.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

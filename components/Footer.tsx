import Link from "next/link";
import { navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="max-w-md">
          <p className="font-serif text-3xl">Lannion, Bretagne</p>
          <p className="mt-5 text-sm leading-7 text-white/70">
            Une destination entre patrimoine, art de vivre breton et innovation. Ce site propose
            une lecture inspirante et pratique pour organiser un séjour élégant à Lannion.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-dune">
            Explorer
          </p>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-dune">
            Inspirations
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-white/75">
            <li>Patrimoine médiéval et vues sur le Léguer</li>
            <li>Gastronomie marine et tables locales</li>
            <li>Écosystème numérique et télécom breton</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-xs uppercase tracking-[0.2em] text-white/45">
        Lannion en mouvement • Site d’inspiration locale
      </div>
    </footer>
  );
}

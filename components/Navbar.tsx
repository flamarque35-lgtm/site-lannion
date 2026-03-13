"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-ink/85 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl tracking-wide text-white">
            Lannion
          </Link>
          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-white/85 transition hover:text-white"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/12"
                      transition={{ type: "spring", stiffness: 280, damping: 30 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 sm:inline-flex"
            >
              Planifier un séjour
            </Link>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-label="Ouvrir le menu"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="mt-4 rounded-[1.75rem] border border-white/10 bg-white/10 p-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      active ? "bg-white text-ink" : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 rounded-2xl bg-sand px-4 py-3 text-center text-sm font-semibold text-ink"
              >
                Planifier un séjour
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

"use client";

import { motion } from "framer-motion";

const fields = [
  { label: "Nom", type: "text", placeholder: "Votre nom" },
  { label: "E-mail", type: "email", placeholder: "vous@exemple.fr" },
  { label: "Projet de séjour", type: "text", placeholder: "Week-end, itinéraire, groupe..." }
] as const;

export function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="rounded-[2rem] border border-ink/10 bg-white p-8 shadow-soft"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.label} className="flex flex-col gap-2 text-sm font-medium text-ink">
            {field.label}
            <input
              type={field.type}
              placeholder={field.placeholder}
              className="rounded-2xl border border-ink/10 bg-sand/40 px-4 py-3 text-sm text-ink outline-none transition focus:border-copper"
            />
          </label>
        ))}
        <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium text-ink">
          Message
          <textarea
            placeholder="Décrivez votre envie de découverte à Lannion."
            rows={6}
            className="rounded-2xl border border-ink/10 bg-sand/40 px-4 py-3 text-sm text-ink outline-none transition focus:border-copper"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm leading-6 text-ink/60">
          Formulaire de démonstration. Intégrez ensuite votre service d’envoi préféré.
        </p>
        <button
          type="submit"
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-pine"
        >
          Envoyer la demande
        </button>
      </div>
    </motion.form>
  );
}

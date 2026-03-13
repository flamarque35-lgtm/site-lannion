import type { Metadata } from "next";

export const siteUrl = "https://www.lannion-elegance.fr";

export const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/decouvrir-lannion", label: "Découvrir Lannion" },
  { href: "/visites-activites", label: "Visites & Activités" },
  { href: "/gastronomie", label: "Gastronomie" },
  { href: "/innovation", label: "Innovation" },
  { href: "/infos-pratiques", label: "Infos pratiques" },
  { href: "/contact", label: "Contact" }
] as const;

type MetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createMetadata({
  title,
  description,
  path
}: MetadataInput): Metadata {
  const fullTitle = `${title} | Lannion, Bretagne`;
  const url = `${siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Lannion, Bretagne",
      locale: "fr_FR",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description
    }
  };
}

export const homeHighlights = [
  {
    title: "Ville d’art & de rivière",
    text: "Des maisons à pans de bois aux quais du Léguer, Lannion cultive un charme calme et lumineux."
  },
  {
    title: "Escapades vers la côte",
    text: "La ville est un point de départ idéal vers la Côte de Granit Rose, ses ports et ses sentiers marins."
  },
  {
    title: "Énergie créative",
    text: "Pôle technologique majeur de Bretagne, Lannion mêle recherche, ingénierie et qualité de vie."
  }
] as const;

export const discoverMoments = [
  {
    title: "Le centre historique",
    text: "Ruelles pavées, façades anciennes, escaliers et places discrètes dessinent une promenade élégante."
  },
  {
    title: "Le Léguer",
    text: "La rivière traverse la ville avec douceur et offre des points de vue changeants au fil des marées."
  },
  {
    title: "Les marchés",
    text: "Le jeudi matin, Lannion s’anime autour d’un marché réputé, généreux et très vivant."
  }
] as const;

export const practicalInfo = [
  {
    label: "Accès",
    value: "Gare SNCF, proximité de l’aéroport Lannion-Côte de Granit et liaisons routières vers Guingamp, Morlaix et Brest."
  },
  {
    label: "Meilleure période",
    value: "D’avril à octobre pour profiter pleinement des balades, terrasses, marées et événements."
  },
  {
    label: "Ambiance",
    value: "Un rythme doux, commerçant et culturel, apprécié autant pour les week-ends que pour les séjours prolongés."
  }
] as const;

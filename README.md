# Lannion, Bretagne

Site premium en français consacré à Lannion, pensé avec Next.js 14, TypeScript, Tailwind CSS et Framer Motion.

## Contenu

- `Accueil`
- `Découvrir Lannion`
- `Visites & Activités`
- `Gastronomie`
- `Innovation`
- `Infos pratiques`
- `Contact`

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion

## Installation

Prérequis:

- Node.js `18.17+` ou `20+`
- npm `9+`

Installer les dépendances:

```bash
npm install
```

Lancer le serveur de développement:

```bash
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Structure

```text
app/
  page.tsx
  decouvrir-lannion/page.tsx
  visites-activites/page.tsx
  gastronomie/page.tsx
  innovation/page.tsx
  infos-pratiques/page.tsx
  contact/page.tsx
components/
lib/
```

## Notes

- Tout le contenu visible est rédigé en français.
- Chaque page exporte ses métadonnées SEO.
- Le projet utilise des composants réutilisables pour la navigation, les sections, les cartes et les animations.
- Le formulaire de contact est visuel uniquement et peut ensuite être relié à une API ou à un service d’envoi.

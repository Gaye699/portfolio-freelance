# Portfolio Freelance - Site MINDERS

Reproduction fidèle du site MINDERS dans le cadre du TP d'ergonomie et CSS avec Tailwind CSS v4 et Next.js 15.

## Description du projet

Site web moderne et responsive présentant une communauté d'artistes créatifs. Le projet met en œuvre les principes d'ergonomie web et le framework utility-first Tailwind CSS v4 avec l'approche CSS-first.

## Technologies utilisées

- Next.js 15.1.0
- React 18.3.1
- Tailwind CSS v4.0.0
- TypeScript 5
- PostCSS 8.4.49

## Fonctionnalités

- Design responsive (mobile-first)
- Navigation adaptative (desktop/mobile)
- Section hero avec image
- Tags flottants avec positionnement absolu
- Galerie d'équipe avec effet hover et overlay
- Liste d'événements avec accordéon
- Formulaire de contact stylisé
- Footer avec gradient

## Installation et lancement

### Prérequis

- Node.js 18.x ou supérieur
- npm ou yarn

### Étapes d'installation

1. Cloner le repository
```bash
git clone https://github.com/VOTRE_USERNAME/portfolio-freelance.git
cd portfolio-freelance
```

2. Installer les dépendances
```bash
npm install
```

3. Lancer le serveur de développement
```bash
npm run dev
```

4. Ouvrir le navigateur sur http://localhost:3000

## Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Compile le projet pour la production
- `npm start` - Lance le serveur en mode production
- `npm run lint` - Vérifie le code avec ESLint

## Approche CSS-first avec Tailwind v4

Ce projet utilise la nouvelle approche CSS-first de Tailwind CSS v4 :

- Configuration dans `globals.css` avec `@theme` au lieu de `tailwind.config.js`
- Design tokens définis en variables CSS
- Utilitaires personnalisés avec `@utility`
- Import simplifié avec `@import "tailwindcss"`

### Design tokens
```css
@theme {
  --color-dark: #06050F;
  --color-purple: #CDA5D5;
  --color-lime: #E8FE74;
  --font-schibsted: "Schibsted Grotesk", sans-serif;
}
```

## Responsive Design

Le site est entièrement responsive avec une approche mobile-first :

- Mobile : < 640px
- Tablet : 640px - 1024px
- Desktop : >= 1024px

Breakpoints Tailwind utilisés :
- `sm:` 640px
- `md:` 768px
- `lg:` 1024px

## Sections principales

### Header
Navigation adaptative avec menu hamburger sur mobile et navigation complète sur desktop.

### Hero
Titre principal avec image en ratio 16:9 et coins très arrondis (100px sur desktop).

### Showcasing diversity
Présentation de la communauté avec tags flottants en position absolue sur desktop et en grille flexible sur mobile. Le tag "performance" utilise un dégradé de bordure et de texte.

### Team
Galerie de 4 photos avec effet hover sur la 3ème photo (flou + overlay + texte). Bouton "Drag" circulaire en position absolue.

### Events
Liste d'événements avec système d'accordéon. L'événement ouvert a une bordure dégradée violette.

### Formulaire
Formulaire de contact avec 4 champs et bouton jaune/vert. Effet focus sur les champs.

### Footer
3 colonnes avec liens sociaux, contact et mentions légales. Bandeau dégradé en bas de page.

## Points techniques notables

- Utilisation de `position: absolute` pour les tags avec conversion des classes non-standard Tailwind (`top-25` → `top-[100px]`)
- Effet blur et overlay au hover avec `group-hover`
- Bordures dégradées avec `linear-gradient` et `border-box`
- Text gradient avec `-webkit-background-clip: text`
- Prévention du scroll horizontal avec `overflow-x-hidden`

## Auteur

Projet réalisé dans le cadre du TP d'ergonomie CSS - MyDigitalSchool

## Licence

Ce projet est à but éducatif uniquement


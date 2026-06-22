# Galerie Template — Studio C Leuze

Galerie photo statique privée, construite avec [Astro](https://astro.build) + Tailwind CSS v4.

## Utilisation

### 1. Ajouter les photos

Dépose les fichiers image dans `public/photos/`. Les formats supportés : `.jpg`, `.jpeg`, `.png`, `.webp`.

> Les photos ne sont pas versionnées dans git (voir `.gitignore`).

### 2. Configurer la galerie

Édite `src/config.ts` :

```ts
export const config = {
  title: 'Impressions',       // Titre affiché en haut
  subtitle: '22 juin 2026',   // Sous-titre (laisser vide pour masquer)
  passwordEnabled: true,      // true = galerie protégée par mot de passe
  password: 'motdepasse',     // Mot de passe (ignoré si passwordEnabled: false)
};
```

### 3. Lancer en développement

```bash
npm install
npm run dev
```

### 4. Build pour la production

```bash
npm run build
```

Le site généré est dans `dist/` — déposable sur n'importe quel hébergement statique (Netlify, Vercel, GitHub Pages…).

## Fonctionnalités

- **Grille masonry** responsive, générée automatiquement depuis `public/photos/`
- **Lightbox** avec navigation clavier (←/→/Esc), clic en dehors, et swipe mobile
- **Protection par mot de passe** optionnelle — vérification côté client via SHA-256, persistée en session
- **Noindex / nofollow** — la galerie n'est pas indexée par les moteurs de recherche

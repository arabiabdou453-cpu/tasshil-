# Site Tasshil

Site vitrine de **Tasshil**, studio de logiciels métiers, en français (`/fr`) et en arabe (`/ar`).
Il présente aussi **Dentilo**, le logiciel de gestion pour cabinets dentaires.

Le site est statique : [Astro](https://astro.build) produit du HTML, sans base de données ni compte.

## Démarrer

Il faut Node.js 22.23 ou plus récent.

```bash
npm install
npm run dev          # http://localhost:4321/fr
```

| Commande | Rôle |
| --- | --- |
| `npm run build` | Vérifie les types et produit le site dans `dist/` |
| `npm test` | Contrôle les liens, les titres et l’égalité des pages françaises et arabes (après un build) |
| `npm run launch-check` | Liste les informations qui manquent avant la mise en ligne |

## Où modifier quoi

| Pour changer… | Ouvrir |
| --- | --- |
| Un texte français ou arabe | `src/i18n/fr.ts`, `src/i18n/ar.ts` |
| Le téléphone, WhatsApp, le prix, la vidéo, l’équipe, les mentions légales | `src/config/site.ts` |
| Les couleurs, les polices, les espacements | `src/styles/global.css` |
| Une section | `src/components/` |
| Une page | `src/pages/[lang]/` |
| Un écran de Dentilo | `src/assets/dentilo/<nom>-<langue>.png` |

Chaque page est écrite une seule fois et sert pour les deux langues. Si un texte manque en arabe, le build échoue.

## Informations manquantes

Dans `src/config/site.ts`, `null` veut dire « pas encore décidé ». En développement et dans les aperçus
Vercel, un cadre en pointillés indique ce qui manque. En production, la section est masquée.

### Ajouter la vidéo de présentation

1. Mettre dans `public/video/` la vidéo (MP4), une image de couverture et deux fichiers de sous-titres `.vtt`.
2. Remplir `video` dans `src/config/site.ts` :

```ts
video: {
  src: '/video/tasshil.mp4',
  poster: '/video/tasshil.jpg',
  captions: { fr: '/video/tasshil-fr.vtt', ar: '/video/tasshil-ar.vtt' },
},
```

La vidéo ne se charge que lorsque le visiteur appuie sur lecture.

## Règles

- Les écrans de Dentilo montrent uniquement des patients fictifs. Ne jamais publier un écran d’un vrai cabinet.
- Ne pas citer un client sans son accord écrit.
- N’annoncer que ce qui existe.

## Mise en ligne

`vercel.json` contient les réglages de build, la redirection de `/` vers la bonne langue et les en-têtes de sécurité.
Après un changement de domaine, définir la variable `SITE_URL` (par exemple `https://exemple.com`) dans Vercel.

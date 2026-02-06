# Charte du projet Cégep Maps

Cette application web est une recréation de Google Maps, mais pour le Cégep de Saint-Jean-sur-Richelieu. Plusieurs personnes dans le Cégep se perdent dans les nombreux couloirs labyrinthiques de l’école, alors il est possible avec ce site de trouver le chemin le plus court vers sa destination grâce à sa position GPS, ou une location entrée. De plus, il est possible de trouver des locaux sans cours grâce à une API vers Omnivox (Connexion nécessaire).

![Exemple venant d’Apple Maps](phone_maps_example.png)

![Solution actuelle du Cégep de Saint-Jean-sur-Richelieu](cegep_map_website.png)

## Utilisateurs ciblés

- Étudiants en première session ne désirant pas se perdre en essayant de se rendre à ses premiers cours
- Étudiants cherchant des classes libres pour discuter avec des amis ou faire des travaux d’équipe
- Nouveau personnel n’étant pas encore accommodé aux multiples couloirs du Cégep
- Tout le monde se demandant «Où sont les corridors J???»

## Applications existantes ou ressemblantes

[Google Maps](https://www.google.ca/maps), [Apple Maps](https://www.apple.com/ca/maps/), [Open Street Map](https://www.openstreetmap.org/), ou tout autre logiciel de localisation et d’itinéraire, utilisent la même logique qu’utilisée dans cette application web, mais à plus grande échelle. De plus, la [carte interactive du Dix30](https://www.quartierdix30.com/directory-and-map) a le même but que ce site internet; s’orienter dans un endroit complexe. La seule méthode existante que le CStJean a implémentée est la mise en place de pancarte dans les couloirs, une méthode peu efficace puisque certains élèves s’amusent a enlevé les flèches de ceux-ci.

## Spécificités

- Permets de naviguer plus facilement et efficacement dans le Cégep
    – Comme si les pancartes actuelles étaient interactives et toujours dans notre poche
    – S’adapte plus facilement aux changements (par exemple les nouveaux locaux J avec leur feuille de papier pour s’orienter, une simple mise à jour de la DB est nécessaire pour le site)
- Permets de trouver des classes libres plus facilement qu’en passant par Omnivox
    – Omnivox est difficile et pas intuitif, ce site web rendrait ça clair

## Disciplines scientifiques

- Mathématiques discrètes
    – La fonctionnalité pour trouver le chemin le plus rapide entre 2 points utilise la théorie des graphes

## Nouveautés scientifiques et informatiques

### 1 — Implémentation de l’algorithme de Dijkstra sur une carte interactive

Ce site permettra d’en apprendre plus sur l’algorithme de Dijkstra sur un graphe de nœuds formant les chemins disponibles de l’école, ce qui constitue une nouveauté scientifique. Puis, la carte interactive étant vectorielle pour permettre d’agrandir sans perdre de résolution, dessiner les corridors et les chemins extérieurs à la bonne place pour faciliter la navigation pour les utilisateurs sera une nouveauté informatique.

### 2 — Interface et expérience utilisateur sur téléphone

La création d’une interface multiplateforme entre ordinateur et appareil mobile sera une nouveauté purement informatique. L’apprentissage d’un nouveau framework Python sera requis, et la méthode de déploiement sur un serveur reste aussi à apprendre.

## Technologies

- [HTML, CSS](https://developer.mozilla.org/en-US/) et [TypeScript](https://www.typescriptlang.org/)
- [React](https://react.dev/) avec le framework [Next.js](https://nextjs.org/)
- UI/UX avec [PostCSS](https://postcss.org/) / [Tailwind CSS](https://tailwindcss.com/) et [daisyUI](https://daisyui.com/)
- Libraries tels que [MUI Icons](https://mui.com/material-ui/material-icons/), [react-draggable](https://www.npmjs.com/package/react-draggable) et [react-spring](https://react-spring.dev/)
- Outils de tests [Jest](https://jestjs.io/) pour TypeScript

## Risques et défis

- Manque de temps pour finir le projet en 3 mois
- Courbe d’apprentissage trop élevée (perte de motivation)
- Apprendre de nouveaux langages / frameworks
- Apprendre comment développer pour plusieurs plateformes
- Développer de nouvelles compétences en mathématiques

## Références additionnelles

- [Documentation de React](https://react.dev/reference/react)
- [Tutoriel sur React](https://react.dev/learn)
- [Tutoriel sur Next.js](https://nextjs.org/learn)
- [Documentation de daisyUI](https://daisyui.com/docs/install/)
- [Tutoriel vidéo sur React](https://www.youtube.com/watch?v=SqcY0GlETPk&t=0s)
- [Tutoriel vidéo sur Next.js](https://www.youtube.com/watch?v=ZVnjOPwW4ZA)
- [Démo de l’algorithme Dijkstra](https://www.youtube.com/watch?v=pSqmAO-m7Lk)
- [Tutoriel sur l'implémentation de l'alogrithme](https://www.youtube.com/watch?v=t2d-XYuPfg0)
- [Tutoriel sur les interfaces graphiques](https://ux.princeton.edu/learn-ux/blog/intuitive-interface)

---

Retour au [README](../README.md)

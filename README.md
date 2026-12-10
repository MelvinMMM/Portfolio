# Portfolio de Melvin Mateta — v3.2.0

> **"Développeur Web & Créatif — Fast, Modern & Cyber Interfaces"**  
> Conception d'applications web réactives, architecture modulaire, composition musicale et interfaces cyberpunk soignées.

[![Version](https://img.shields.io/badge/version-3.2.0-00f7ff.svg?style=for-the-badge&logo=semver)](https://github.com/MelvinMMM/portfolio)
[![Status](https://img.shields.io/badge/status-production_ready-00ff66.svg?style=for-the-badge)](https://github.com/MelvinMMM/portfolio)
[![RGAA 4.1](https://img.shields.io/badge/RGAA_4.1-conforme_AA-57e6ff.svg?style=for-the-badge)](https://www.numerique.gouv.fr/publications/rgaa-accessibilite/)
[![W3C](https://img.shields.io/badge/W3C-validé-brightgreen.svg?style=for-the-badge)](https://validator.w3.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)

---

## Nouveautés de la Version 3.2.0 (Décembre 2026) : Sodio v2.0.0, Contrastes RGAA 4.1 AA & Refactoring

Cette version **3.2.0** intègre le projet **Sodio (Sonic-Audio) v2.0.0**, renforce la conformité **RGAA 4.1 (Niveaux A + AA)** sur l'ensemble des pages (y compris le Mode Sonic et les démos) et assainit intégralement la base de code :

- **Ajout & Refonte de [Sodio (Sonic-Audio) v2.1.0](detail/detailsodio.html)** : Fiche complète dédiée à l'application Windows de dictée vocale STT V2 (**Whisper Local GPU NVIDIA CUDA < 0,3 s** + **Google Gemini multi-modèles**, refonte UI lissée, fenêtres natives sans terminal et pilule HUD dynamique Win32 réactive à la voix), intégrée dans l'accueil, le catalogue `projets.html` et tous les carrousels de projets connexes.
- **Refonte complète des Contrastes RGAA 3.2 & 3.3 (Modes Tech & Sonic)** :
  - Vérification mathématique de tous les couples texte/fond (**≥ 4,5:1**) et composants d'interface / bordures / focus (**≥ 3:1**).
  - Ajustement du dégradé **Mode Sonic**, ajout d'un voile de lisibilité sur les cartes GIF au survol et contour `:focus-visible` à fort contraste sur bleu comme sur or.
  - Centralisation des couleurs dans les variables CSS globales (`:root`).
- **Accessibilité Clavier, Médias & Navigation (RGAA 4.1 A + AA)** :
  - Création d'une page **[Plan du site](plan-du-site.html)** reliée depuis le pied de page de chaque page (2ᵉ système de navigation, RGAA 12.1).
  - Badges de filtrage convertis en `<button type="button">`, 13 liens « Voir plus » rendus explicites via `.sr-only` (RGAA 6.1), et lightbox agrandie pilotable au clavier avec bouton Fermer et piège de focus (RGAA 7.1 / 7.3).
  - Suppression du déclenchement sonore automatique au rechargement en Mode Sonic (RGAA 4.10), liaison `aria-describedby` sur toutes les vidéos de démonstration, et respect strict de `prefers-reduced-motion` (anneaux, particules, vidéos, GIFs).
  - Mise en conformité des sous-pages démos (`projets/calculatrice.html` et `projets/maquette.html`) et du piège de focus sur le mini-jeu (`apropos.html`).
- **Ménage & Nettoyage du Code** :
  - Suppression du blog inutilisé (`forum.html`, `css/blog.css`) et de sa référence `sitemap.xml`.
  - Suppression de l'ensemble des commentaires et du code mort dans les fichiers HTML, CSS et JS.
  - Mise à jour de **Mixology Master** en `v2.0.0` et intégration du nouveau portrait détouré (`img/melvin_portrait.png`).

---

## ♿ Nouveautés de la Version 3.1.0 (Octobre 2026) : Conformité RGAA 4.1, W3C & Accessibilité Clavier

Cette version **3.1.0** consacre l'accessibilité numérique inclusive et la standardisation web du portfolio :

- **Conformité Intégrale RGAA 4.1 (WCAG 2.1 AA) & W3C** : Audit complet sur l'ensemble des 18 pages HTML et feuilles de style CSS avec **0 anomalie détectée**.
- **Navigation Clavier Optimisée & Débridée** :
  - Lien d'évitement (_Skip Link_) actif sur toutes les pages avec transfert physique de focus (`tabindex="-1"` sur `<main id="main-content">`).
  - Débridage du défilement des touches fléchées et espace dans la page À Propos (restriction stricte du jeu au canvas focusé).
  - Menu mobile hermétique à la fuite de tabulation (`visibility: hidden`) et support de la touche `Escape` (W3C APG).
  - Carrousel de projets avec support natif de `disabled` et défilement horizontal direct au clavier (`tabindex="0"`).
- **Repères et Hiérarchie Sémantiques** : Landmarks `<header role="banner">`, `<main id="main-content">`, `<nav id="main-nav">`, `<footer role="contentinfo">`, élimination de tous les sauts de hiérarchie de titres (`h2 -> h5` résolu en `<h3>`).
- **Contrôles Multimédia Réactivés** : Prise de contrôle utilisateur sur toutes les vidéos du site (`controls`, `aria-label`, `title`).
- **Sécurisation & Labellisation des Liens** : Protection `rel="noopener noreferrer"` systématique et mentions explicites `(nouvel onglet)` pour les lecteurs d'écran.

---

## 🚀 Nouveautés Majeures de la Version 3.0.0 (Septembre 2026)

Cette version **3.0.0** marque une évolution majeure du portfolio avec l'intégration d'applications déployées à forte valeur ajoutée, un moteur de recherche et de filtrage dynamique instantané, une refonte responsive complète en glassmorphism cyberpunk et une restructuration propre et modulaire des assets.

### 🌟 1. Nouveaux Projets Déployés & Réalisations

- **[Mixology Master](detail/detailmixology.html) (v1.2.0)** : Application web d'entraînement et révision interactive pour barmans (QCM, chronomètre, scoring, synthèse vocale Web Audio API et moteur de questions Python). Déployée en production sur [Netlify](https://mixologie-mastering.netlify.app/) • [Code source GitHub](https://github.com/MelvinMMM/Mixologie-Mastering).
- **[ToitMoi](detail/detailtoitmoi.html) (v0.1.0)** : Plateforme SaaS d'estimation immobilière et de simulation financière avancée avec animations interactives fluides (React, TypeScript, Framer Motion, Tailwind CSS, Docker). Déployée sur [Netlify](https://toitmoi.netlify.app/) • [Code source GitHub](https://github.com/MelvinMMM/ToitMoi).
- **[La Légende d'El Agatha](detail/detailelagatha.html) (v1.0.0)** : Action-RPG 2D rétro développé de A à Z en JavaScript Canvas avec moteur physique, système de combat en temps réel et bande-son chiptune originale composée sur LMMS. Déployée sur [Netlify](https://lalegendedelagatha.netlify.app/) • [Code source GitHub](https://github.com/MelvinMMM/la-legende-del-agatha).

### ⚡ 2. Le Hub de Navigation Cyber & Filtrage par Badges (`projets.html`)

- **Recherche en temps réel** : Moteur de recherche Vanilla JS instantané insensible à la casse et aux accents sur les titres, résumés et tags.
- **Filtrage dynamique par badges technologiques** : Comptage automatique et sélection parmi 25 technologies (React, TypeScript, Three.js, Python, Tailwind CSS, Docker, etc.).
- **Deep Linking & Interconnexion** : Support des paramètres d'URL (`?tag=...` et `?search=...`) avec mise à jour d'historique (`history.replaceState`) et redirection directe depuis les badges de l'accueil (`index.html`).
- **Gestion d'état vide (_Empty State_)** et masquage automatique des catégories sans résultat.

### 💎 3. Refonte Responsive & Cyber Glassmorphism des Pages Détails (`css/detailprojets.css`)

- **HUD Metadata Card** : En-têtes techniques façon widget cyberpunk avec bordures néon cyan et grilles CSS adaptatives.
- **Hiérarchie sémantique mobile** : Restructuration de l'ordre d'affichage (Titre/Description d'abord `order: 1`, Médias pleine largeur ensuite `order: 2`).
- **Micro-interactions & Glassmorphism** : Cartes de fonctionnalités encapsulées avec effets de lueur et d'élévation au survol.
- **Standardisation des versions logicielles** : Intégration systématique des badges `vX.X.X` sur l'ensemble des 12 fiches projets.

### 🌀 4. Mode Sonic Rétro & Immersion Graphique

- **Bouton dédié** : Intégration de l'icône vectorielle officielle `sonic-icon.svg`.
- **Identité visuelle dynamique** : Remplacement du logo de marque par le logo Sonic bleu haute définition (`img/sonic/logo-sonic.png`), favicon dynamique, halo néon doré (_Golden Ring_), GIFs animés et lecteur musical rétro.

### 📁 5. Modularisation & Nettoyage Complet de l'Architecture (`img/`)

- **14 sous-dossiers thématiques** : Encapsulation autonome de toutes les ressources médias (`agatha/`, `arbitrage/`, `calculatrice/`, `chicbook/`, `eventhorizon/`, `maquette/`, `mixology/`, `pokedex/`, `portfolio-wp/`, `prospection/`, `seikan/`, `sonic/`, `tcta/`, `toitmoi/`).
- **Racine épurée** : Réduction aux seuls assets globaux (`logo.png`, `melvin3.png`).
- **Suppression de plus de 25 fichiers orphelins** (~3.8 Mo allégés).
- **Harmonisation globale** : Copyright 2026, intégration des liens YouTube et reset CSS universel `box-sizing: border-box`.

---

## 👤 Auteur & Profil

- **Melvin Mateta** — Développeur Web Fullstack, Créateur No-Code / Low-Code, Musicien & Data Analyst.
- **YouTube** : [@rohaxmm6315](https://www.youtube.com/@rohaxmm6315)
- **GitHub** : [@MelvinMMM](https://github.com/MelvinMMM)

---

## 🛠️ Stack Technique & Outils

| Domaine             | Technologies & Outils                                                                       |
| :------------------ | :------------------------------------------------------------------------------------------ |
| **Frontend & Web**  | HTML5, CSS3 Moderne (CSS Grid, Flexbox), JavaScript (ES6+ Vanilla), React, TypeScript       |
| **Styling & UI**    | Vanilla CSS (Glassmorphism sur mesure, 0 framework lourd superflu), Tailwind CSS, Bootstrap |
| **3D & Canvas**     | Three.js, Globe.gl, HTML5 Canvas API (Game Engine 2D)                                       |
| **Backend & Logic** | PHP, Python, Web Audio API                                                                  |
| **Data & Analyse**  | Pandas, Streamlit, Data Science, Airtable, Zapier                                           |
| **DevOps & Outils** | Docker, Git, GitHub, Netlify, WordPress, Divi, Figma, LMMS                                  |
| **Typographie**     | **Orbitron** (titres cyberpunk / néon) & **IBM Plex Mono** (code / badges / métadonnées)    |

---

## 📂 Architecture du Projet

```text
Portfolio/
├── css/
│   ├── global.css            # Styles globaux, variables CSS, reset box-sizing, navbar & footer
│   ├── index.css             # Styles de la page d'accueil (Hero, Stack, Services, Derniers projets)
│   ├── projets.css           # Catalogue des projets, Hub de filtrage, barre de recherche
│   ├── detailprojets.css     # Fiches détaillées, glassmorphism HUD, carrousels, lightbox, responsive
│   ├── apropos.css           # Page À Propos et intégration du jeu Canvas
│   ├── plan-du-site.css      # Styles de la page Plan du site (RGAA 12.1)
│   ├── sonic.css             # Thème alternatif immersif Mode Sonic (contrastes AA)
│   ├── stylec.css            # Feuille de style dédiée pour la calculatrice interactive
│   └── stylem.css            # Feuille de style dédiée pour le générateur de maquettes
├── js/
│   ├── index.js              # Gestion du Mode Sonic, audio et anneaux
│   ├── burger.js             # Menu mobile accessible au clavier
│   ├── click-light.js        # Particules au clic et lightbox clavier accessible
│   ├── filter-projects.js    # Moteur de recherche et de filtrage dynamique par badges
│   ├── scroll-projects.js    # Carrousel tactile et clavier des projets suggérés
│   └── game.js               # Moteur du mini-jeu interactif Canvas (page À Propos)
├── img/                      # Dossiers modulaires dédiés par projet + assets globaux (incluant sodio/)
├── detail/                   # 13 fiches projets individuelles (incluant detailsodio.html)
├── projets/                  # Mini-applications interactives hébergées localement
│   ├── calculatrice.html
│   └── maquette.html
├── index.html                # Page d'accueil principale
├── projets.html              # Hub des projets avec recherche & filtres
├── apropos.html              # Parcours, compétences et mini-jeu interactif
├── plan-du-site.html         # Plan du site complet (2e système de navigation RGAA 12.1)
├── sitemap.xml               # Plan XML pour Google Search Console
├── robots.txt                # Directives d'indexation SEO
├── _headers                  # En-têtes de sécurité Netlify
└── README.md                 # Documentation officielle du projet
```

---

## ⚡ Installation & Utilisation Locale

### Prérequis

- Un navigateur moderne (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).
- Une extension de serveur local (ex. **Live Server** sur Visual Studio Code) pour exécuter sans restriction de politique CORS les modules JavaScript, les pistes audio et les textures Canvas/WebGL.

### Déploiement local

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/MelvinMMM/portfolio.git
   cd portfolio
   ```
2. **Lancer un serveur local** :
   - Avec VS Code : Clic droit sur `index.html` > _Open with Live Server_.
   - Ou avec Python :
     ```bash
     python -m http.server 8000
     ```
     Puis ouvrir `http://localhost:8000` dans le navigateur.

---

## 📜 Licence & Droits

Tous droits réservés © 2026 **Melvin Mateta**.  
Code source disponible sous licence MIT.

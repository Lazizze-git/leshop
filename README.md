# Memories® Studio

Site vitrine du studio de production textile et brand identity **Memories® Studio**
(Lausanne, Suisse — production Lausanne × Portugal).

Site statique : HTML, CSS et JavaScript natifs. Aucun framework, aucune étape de
build, aucune dépendance npm.

---

## Direction artistique

Tout le cadrage visuel est dans **[`DIRECTION-ARTISTIQUE.md`](DIRECTION-ARTISTIQUE.md)**.
Ce document fait référence : en cas de conflit avec le code, c'est lui qui tranche.

Le concept en une phrase :

> La carte du métro de New York de 1972 — un fond noir chaud, cinq couleurs qui
> ne servent qu'à dire où l'on est, des panneaux pleins partout où il y a
> vraiment à lire, et rien qui bouge sans raison.

Chaque page est une **ligne** numérotée, chaque section une **station** :

| Ligne | Page | Couleur |
|---|---|---|
| 1 | `studio.html` | vert `#3ECF6E` |
| 2 | `services.html` | bleu `#5B9DFF` |
| 3 | `realisations.html` | jaune `#F6C700` |
| 4 | `atelier.html` | rose `#FF7ACF` |
| 5 | `contact.html` | rouge `#FF6B5E` |

La rubrique se déclare par une seule classe sur le `<body>` (`line-1` à `line-5`) :
tout le CSS ne lit ensuite que `--line`.

---

## Démarrer

Le site s'ouvre tel quel dans un navigateur, mais les modules JavaScript
exigent d'être servis en HTTP (l'ouverture directe d'un fichier les bloque) :

```bash
python3 -m http.server 5502
# puis http://localhost:5502
```

Ou l'extension **Live Server** de VS Code — le port 5502 est déjà réglé dans
`.vscode/settings.json`.

---

## Police

Le site utilise **Archivo** (Omnibus-Type, licence SIL OFL 1.1), auto-hébergée.

L'auto-hébergement est volontaire : aucune requête n'est envoyée à Google depuis
le navigateur du visiteur, ce qui évite de transmettre son adresse IP à un tiers
hors de Suisse (nLPD / RGPD).

Si `fonts/` est vide, le site s'affiche dans la police de repli (Helvetica /
Arial) : la mise en page tient, mais les proportions ne sont pas les bonnes et
l'axe de largeur variable — dont la grille d'accueil se sert pour ajuster les
mots longs — reste sans effet.

---

## Structure

```
├── DIRECTION-ARTISTIQUE.md   référence visuelle
├── index.html                accueil — le plan du réseau
├── studio.html               ligne 1
├── services.html             ligne 2
├── realisations.html         ligne 3
├── atelier.html              ligne 4
├── contact.html              ligne 5
├── css/
│   ├── styles.css            point d'entrée, ordre des imports
│   ├── tokens.css            couleurs, typo, espacements
│   ├── base.css              éléments HTML
│   ├── signaletique.css      pastille · plaque · trait · flèche
│   └── …                     un fichier par page ou composant
├── js/                       modules natifs (nav, reveal, formulaire)
├── fonts/                    Archivo variable (auto-hébergée)
└── assets/                   photographies
```

---

## Règles à ne pas casser

Trois contraintes portent la lisibilité du site. Elles sont détaillées dans la
DA, mais valent d'être rappelées ici :

1. **Tout texte de plus de six lignes va sur une `.plate--solid`** — aplat plein
   à la couleur de la rubrique, texte en encre. Le fond noir porte les titres,
   la navigation et les images, jamais les paragraphes.
2. **Un aplat coloré ne porte que de l'encre**, jamais du texte clair.
3. **Aucun champ de saisie sur fond sombre** — les champs du formulaire gardent
   un fond crème neutre.

Aucune couleur ne s'écrit en dur : tout passe par les tokens de `css/tokens.css`,
où chaque valeur porte son ratio de contraste en commentaire.

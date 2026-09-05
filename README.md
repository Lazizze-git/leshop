# Memories® Studio

Site vitrine du studio de production textile et brand identity **Memories® Studio**
(Lausanne, Suisse — atelier à Lausanne, réseau d'usines partenaires).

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
| 4 | `production.html` | rose `#FF7ACF` |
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

Le site utilise **Archivo** (Omnibus-Type, licence SIL OFL 1.1), servie
aujourd'hui par **Google Fonts** depuis le `<head>` de chaque page.

**Elle doit être servie avec son axe de chasse** (`wdth`) : la grille
d'accueil s'en sert (`font-stretch`) pour faire tenir les mots longs dans
leur case. Sans cet axe, la déclaration est ignorée en silence et les mots
se coupent en deux. D'où la requête `Archivo:wdth,wght@62..125,400..700`.

> **À faire avant la mise en ligne — auto-héberger la fonte.**
> L'auto-hébergement évite de transmettre l'adresse IP du visiteur à un tiers
> hors de Suisse (nLPD / RGPD). La chaîne prévue à l'origine (`fonts/` +
> `css/archivo.css`) n'avait jamais été générée : l'import pointait dans le
> vide et tout le site s'affichait en Helvetica. Le CDN est le correctif
> immédiat ; déposer les `.woff2` dans `fonts/`, écrire les `@font-face` dans
> `css/archivo.css`, l'importer en tête de `css/styles.css` et retirer les
> trois `<link>` Google des six pages referme le sujet.

---

## Structure

```
├── DIRECTION-ARTISTIQUE.md   référence visuelle
├── index.html                accueil — le plan du réseau
├── studio.html               ligne 1
├── services.html             ligne 2
├── realisations.html         ligne 3
├── production.html          ligne 4
├── contact.html              ligne 5
├── css/
│   ├── styles.css            point d'entrée, ordre des imports
│   ├── tokens.css            couleurs, typo, espacements
│   ├── base.css              éléments HTML
│   ├── signaletique.css      pastille · plaque · trait · flèche
│   ├── editorial.css         bande de méta · chiffres clés
│   ├── index-liste.css       liste tabulaire `.index`
│   ├── rubrique.css          section numérotée · bloc numéroté
│   ├── offre.css             liste de prestations `.offer`
│   └── …                     un fichier par page ou composant
├── js/                       modules natifs (nav, reveal, formulaire)
├── fonts/                    vide — destiné à l'Archivo auto-hébergée
└── assets/                   photographies
```

---

## Règles à ne pas casser

Quatre contraintes portent la lisibilité et le ton du site. Elles sont détaillées dans la
DA, mais valent d'être rappelées ici :

1. **Tout texte de plus de six lignes va sur une `.plate--solid`** — aplat plein
   à la couleur de la rubrique, texte en encre. Le fond noir porte les titres,
   la navigation et les images, jamais les paragraphes.
   *Exception assumée :* la FAQ de `services.html` est passée sur le noir et
   les deux échelles de `production.html` sur la plaque sombre bordée. Leurs blocs
   tiennent en deux ou trois lignes — ils ne relèvent pas de la lecture longue —
   et ces deux pages portaient chacune quatre aplats de rubrique, ce qui noyait
   la couleur au lieu de la signaler.
2. **Un aplat coloré ne porte que de l'encre**, jamais du texte clair.
3. **Aucun champ de saisie sur fond sombre** — les champs du formulaire gardent
   un fond crème neutre.

4. **Le vocabulaire ferroviaire ne s'écrit jamais à l'écran.** Il sert à
   concevoir — il vit dans la DA, dans les noms de classes et dans les
   commentaires. Aucun texte lu par un visiteur ne dit *ligne*, *station*,
   *arrêt*, *terminus*, *quai*, *correspondance* ni *prochain arrêt*. On écrit
   normalement : « Ce que nous faisons », « 01 / 02 / 03 », « Cinq étapes »,
   « La suite ». Voir la règle absolue au §1 de la DA.

Aucune couleur ne s'écrit en dur : tout passe par les tokens de `css/tokens.css`,
où chaque valeur porte son ratio de contraste en commentaire.

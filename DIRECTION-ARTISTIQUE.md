# DIRECTION ARTISTIQUE — Memories® Studio

**Version 2.0 — 18.08.2026**
Document de référence. Il prime sur le CSS existant en cas de conflit (voir §11).

> **Changement majeur depuis la v1.0 :** le site passe sur **fond noir intégral** (arbitrage client). Toute la palette a été recalculée. Les compensations de lisibilité propres au fond sombre sont regroupées au §9 et ne sont pas négociables — c'est ce qui empêche le noir de fatiguer l'œil sur les pages de texte.

---

## 1. Concept — « LIGNE M »

**Trois mots-clés : Signalétique. Franc. Guidé.**

Memories® Studio ne vend pas des t-shirts, il vend un **réseau d'identité** : design, production, communication — trois lignes qui se croisent sur un même plan. Le site applique littéralement cette idée : **chaque page est une ligne, chaque section est une station, la navigation est une signalétique**.

La référence est l'infographie du métro de New York — mais pas comme décor. On en prend la **discipline** : un vocabulaire minuscule (pastille, plaque, trait, flèche), une couleur qui ne sert qu'à *identifier*, un texte qui ne sert qu'à *diriger*. Unimark/Vignelli n'ont pas fait de la déco, ils ont fait du repérage sous pression, à 3 mètres, dans le bruit. C'est exactement le brief du client : « lisible et intuitif ».

**Le fond est noir, comme la carte de 1972.** Le noir n'est pas une ambiance, c'est le vide entre les lignes — le support neutre sur lequel l'information s'allume. Le studio étant né dans une boutique streetwear, la chaleur revient par deux biais : un noir **chaud** (`#0E0D0C`, jamais un noir pur bleuté) et un blanc cassé **papier** (`#EDEAE3`) qui rappelle l'affiche imprimée.

**La métaphore reste au niveau de la navigation. Elle ne descend jamais dans le décor.**

> **RÈGLE ABSOLUE — la métaphore ne s'écrit jamais (demande client).**
> Le vocabulaire ferroviaire est un **outil de conception**, pas un vocabulaire de marque. Il vit dans ce document, dans les noms de classes et dans les commentaires du code. **Il ne doit apparaître dans aucun texte lu par un visiteur** — ni titre, ni intitulé, ni libellé, ni texte alternatif, ni `aria-label`.
>
> Sont proscrits à l'écran : *ligne* (au sens de rubrique), *station*, *arrêt*, *terminus*, *quai*, *correspondance*, *trajet*, *plan du réseau*, *prochain arrêt*.
>
> On écrit normalement : « Ce que nous faisons » et non « La ligne 2, arrêt par arrêt » ; « 01 / 02 / 03 » et non « Station 2.1 » ; « Cinq étapes » et non « Cinq arrêts » ; « La suite » et non « Prochain arrêt ».
>
> Ce que le visiteur perçoit, c'est le **système visuel** — une couleur par rubrique, un trait, une pastille, une micro-typo de signalétique. Il n'a pas besoin qu'on lui explique d'où il vient, et le lui dire faisait passer le site pour une agence qui se raconte plutôt que pour un studio qui produit.

**La règle qui sauve le fond noir :** tout texte long est posé sur une **plaque claire** — l'équivalent du panneau de quai éclairé. On lit sur du clair, on navigue sur du noir. Voir §9.

---

## 2. Ce que disent les inspirations

### Analyse individuelle (résumé opérationnel)

| # | Référence | Ce qu'on en prend | Ce qu'on laisse |
|---|---|---|---|
| 1 | UI kit MTA (plaques, pastilles, MetroCard) | La **plaque claire à coins arrondis posée sur du sombre** + pastille colorée + hiérarchie à 2 niveaux. Tracking très serré en gras. | Le disque MTA, la MetroCard jaune, le ticket perforé, le gris iOS `#EFEFF4`. |
| 2 | Poster Helvetica sur noir + alphabet en pastilles | **Le fond noir avec le titre blanc plein cadre.** La pastille comme unité atomique du système. | L'alphabet complet en pastilles (gadget), Helvetica elle-même. |
| 3 | Poster Vignelli, lignes épaisses sur blanc cassé | Les traits épais à angles arrondis. Le point plein = station. Les virages à 90° adoucis. | Le fond crème (écarté par l'arbitrage), le texte vertical illisible en marge. |
| 4 | Carte Vignelli 1972 (fond noir) | **La référence maîtresse.** Fond noir, lignes parallèles colorées, labels blancs alignés à gauche, points de station noirs cerclés. | La densité brute (illisible en web mobile) : on garde le principe, pas le taux de remplissage. |
| 5 | Carte NY fluo sur noir | La **haute luminance des couleurs sur noir** — c'est une nécessité de contraste, pas un effet. Les capitales. | Le mélange de 4 teintes criardes dans un même écran. Le texte coloré en petit corps. |
| 6 | Page éditoriale rose bonbon | Le gros titre grotesque qui coule sur toute la largeur. Les colonnes de texte fines en contrepoint. | Le fond coloré pleine page, le texte pâle sur fond saturé (illisible), le centrage flottant. |
| 7 | Bloomberg Businessweek « The Year Ahead » | **La grille de cellules**, le mot qui remplit sa case, l'alternance de cellules pleines/vides, la micro-image insérée dans la grille. | Le remplissage typographique à outrance (chaque mot à une taille différente). |

### Hypothèse d'intention

L'utilisateur n'a pas choisi « du métro » : il a choisi **sept références qui disent toutes la même chose — la couleur est un code, pas une humeur**. Dans chacune, la couleur porte une information (une ligne, une lettre, une rubrique) et le texte reste noir ou blanc. C'est un réflexe de brand designer textile : la couleur, c'est le colorway, pas le vêtement. Le site actuel le fait déjà à moitié (tuiles `--pop-*`) mais sans système. **La DA transforme une intuition en grammaire.**

### Convergences (le cœur de la DA)

1. **Grotesque neutre, gras, tracking négatif, capitales ou casse phrase.** 7/7.
2. **La couleur ne touche jamais le texte courant.** 7/7. Elle remplit une forme, jamais un paragraphe.
3. **Aplats purs, zéro dégradé, zéro ombre, zéro texture.** 7/7.
4. **Coins arrondis sur les blocs, jamais sur les images.** Réf. 1, 3, 4.
5. **Un objet circulaire comme ponctuation.** Réf. 1, 2, 3, 4, 5.
6. **Grille visible, filets assumés, alignement à gauche.** Réf. 1, 6, 7.
7. **Le fond sombre comme support d'information.** Réf. 2, 4, 5 — désormais la base du site.

### Divergences — tranchées

**Tension n°1 — Fond clair (Vignelli poster, Bloomberg) vs fond noir (carte 1972, carte fluo, poster Helvetica).**
→ **TRANCHÉ PAR LE CLIENT : fond noir `#0E0D0C` sur 100% des pages.** C'est la lecture la plus fidèle des références 2, 4 et 5, et la plus spectaculaire.
→ **Contrepartie assumée et compensée :** un fond sombre dégrade la lecture des textes longs (halation, fatigue d'accommodation). La DA le compense par quatre mesures obligatoires — plaque claire pour tout texte long, corps porté à 17px, interlignage à 1.65, blanc cassé au lieu du blanc pur. Voir §9. **Ces mesures ne sont pas des recommandations : sans elles, le fond noir casse la promesse « lisible et intuitif ».**
→ **Bénéfice inattendu :** sur noir, les cinq couleurs de ligne fonctionnent **à la fois** comme texte (≥ 6,9:1) et comme aplat portant du noir (≥ 6,7:1). Sur crème, il aurait fallu deux jeux de valeurs. Le système se simplifie : **une couleur = une valeur**.

**Tension n°2 — Saturation MTA sobre (réf. 1, 3, 4) vs fluo (réf. 5).**
→ **TRANCHÉ : haute luminance, chroma tenu.** Sur noir, une couleur sombre est illisible : la luminance élevée est une obligation de contraste, pas un choix esthétique. On monte donc la clarté (les cinq lignes sont des teintes claires) mais on **plafonne la saturation** pour éviter l'acide. Garde-fou de quantité : **une seule teinte vive dominante par écran**, hors accueil.

**Tension n°3 — Densité de carte (réf. 4) vs respiration de poster (réf. 3).**
→ **TRANCHÉ : respiration.** Densité seulement sur le hub d'accueil (grille Bloomberg, filets serrés, zéro gouttière). Partout ailleurs, une idée par bande horizontale. Sur fond noir, la densité fatigue deux fois plus vite : la respiration est un impératif, pas un style.

**Tension n°4 — Space Grotesk (existant) vs grotesque néo.**
→ **TRANCHÉ : on remplace Space Grotesk par Archivo.** Voir §4.

### Signaux faibles retenus

- **Le trait à bouts arrondis** (stadium) : réf. 1 (MetroCard), 3, 4. `border-radius = épaisseur / 2`. C'est LE détail qui signe le système.
- **Le point de station** (réf. 3, 4) : plein, opaque, posé sur la couleur. Sur fond noir il devient **clair** (`--c-text`) — l'inverse du poster, la même fonction.
- **Le label micro en capitales très espacées** au-dessus du titre (réf. 1 « Add Credit », réf. 7 « Special Issue »). Déjà présent dans le CSS actuel (`.section-label`, `0.22em`) — on le garde, on le calibre.
- **La flèche directionnelle à 45°** (réf. 1, « Penn Station ↙ ») — pas un chevron d'UI, une flèche de quai.

### Anti-références (aucune inspiration ne fait ça → interdit)

Dégradés, ombres portées douces, verre dépoli, icônes en trait fin, arrondis > 24px sur des blocs, texte gris sombre sur fond sombre, images détourées flottantes, sérif, italique, centrage systématique, « lueur » ou `glow` autour des éléments colorés.

### Avertissement propriété visuelle

Le système MTA est une identité protégée et immédiatement reconnaissable. **Ne jamais reproduire** : le disque noir « MTA », les hex officiels exacts (`#0039A6`, `#FCCC0A`, `#EE352E`…), Helvetica, ni la combinaison lettre-dans-pastille avec les mêmes lettres (A, C, E, N, Q, R). Nos décalages obligatoires : noir chaud et blanc cassé papier (pas de noir/blanc purs), Archivo (pas Helvetica), **pastilles numérotées 1→5**, et le `®` de Memories comme signe de tête du système.

---

## 3. Palette

Fond de référence : **`#0E0D0C`**. Tous les ratios ci-dessous sont calculés et vérifiés contre lui, ou contre la surface indiquée.

### 3.1 Neutres — la structure (75–85% de la surface)

| Token | Hex | Rôle | Proportion cible |
|---|---|---|---|
| `--c-bg` | `#0E0D0C` | Fond de page, unique et non négociable | 55% |
| `--c-surface` | `#1F1D1B` | Bloc levé : plaque sombre, champ, ligne alternée | 8% |
| `--c-text` | `#EDEAE3` | **Texte principal.** Blanc cassé chaud, jamais `#FFF` | 12% |
| `--c-text-2` | `#A9A296` | Texte secondaire, légendes, méta | 4% |
| `--c-rule` | `#6B655A` | Filets, bordures, contours d'interface | 3% |
| `--c-rule-soft` | `#2A2724` | Filet purement décoratif, sans rôle de séparation | 1% |
| `--c-paper` | `#F4F1EA` | **Plaque de lecture.** Fond des blocs de texte long | 15% |
| `--c-ink` | `#111110` | Texte sur plaque claire et sur aplat coloré | 2% |

**Ratios neutres — vérifiés**

| Paire | Ratio | Verdict |
|---|---|---|
| `--c-text` sur `--c-bg` | **16,16:1** | AAA |
| `--c-text` sur `--c-surface` | **13,99:1** | AAA |
| `--c-text-2` sur `--c-bg` | **7,67:1** | AAA |
| `--c-text-2` sur `--c-surface` | **6,64:1** | AAA |
| `--c-rule` sur `--c-bg` | **3,36:1** | ✅ composant d'interface — **jamais du texte** |
| `--c-paper` sur `--c-bg` | **17,21:1** | AAA (séparation de plaque très franche) |
| `--c-ink` sur `--c-paper` | **16,75:1** | AAA |
| `--c-rule-soft` sur `--c-bg` | 1,31:1 | ⛔ décoratif uniquement, ne sépare rien |
| `--c-surface` sur `--c-bg` | 1,16:1 | ⛔ **une plaque sombre ne se lit pas sans bordure** → `2px solid var(--c-rule)` obligatoire |

**Pourquoi pas de blanc pur.** `#FFFFFF` sur `#0E0D0C` donne 19,4:1 — trop. Au-delà de ~16:1 sur fond sombre, le texte « halote » : les jambages débordent optiquement et la lecture prolongée fatigue. `#EDEAE3` garde 16,16:1 (AAA large) tout en calmant l'éblouissement, et prolonge la chaleur papier des références 1 et 3. **Le blanc pur est banni du site.**

### 3.2 Couleurs de ligne — l'information (10–20% max de la surface)

Cinq lignes, cinq pages. **Une couleur = une rubrique, à vie.** Numérotation type NY.

| Ligne | Page | Token | Hex | En texte sur `--c-bg` | En aplat, `--c-ink` dessus |
|---|---|---|---|---|---|
| **1** | studio.html | `--line-1` | `#3ECF6E` | **9,57:1** ✅ | **9,32:1** ✅ |
| **2** | services.html | `--line-2` | `#5B9DFF` | **7,13:1** ✅ | **6,94:1** ✅ |
| **3** | realisations.html | `--line-3` | `#F6C700` | **12,10:1** ✅ | **11,78:1** ✅ |
| **4** | production.html | `--line-4` | `#FF7ACF` | **8,26:1** ✅ | **8,04:1** ✅ |
| **5** | contact.html | `--line-5` | `#FF6B5E` | **6,95:1** ✅ | **6,76:1** ✅ |

**Les cinq passent AA et AAA dans les deux usages.** C'est l'avantage structurel du fond noir : un seul jeu de valeurs, aucune exception, aucune couleur interdite en texte. La contrainte « le jaune ne porte jamais de texte » de la v1.0 **disparaît**.

**Règle absolue qui accompagne ce jeu :** sur fond noir, **tout aplat coloré porte du `--c-ink`, jamais du texte clair.** Texte clair sur couleur de ligne = 1,3 à 2,3:1 → illisible sans exception.

### 3.3 Couleurs de ligne sur plaque claire — jeu profond

Les couleurs du §3.2 sont trop claires pour une plaque `--c-paper` (1,4 à 2,5:1 — elles disparaissent). Sur toute surface claire, on bascule **systématiquement** sur ce jeu :

| Token | Hex | Sur `--c-paper` | Blanc cassé dessus |
|---|---|---|---|
| `--line-1-ink` | `#07793A` | **4,89:1** ✅ | 5,52:1 ✅ |
| `--line-2-ink` | `#0B3EA8` | **8,21:1** ✅ | 9,26:1 ✅ |
| `--line-3-ink` | `#F6C700` | **1,42:1** ⛔ | ⛔ |
| `--line-4-ink` | `#B0248C` | **5,35:1** ✅ | 6,04:1 ✅ |
| `--line-5-ink` | `#CE2018` | **4,84:1** ✅ | 5,46:1 ✅ |

**Le jaune est la seule exception du système.** Sur plaque claire il ne peut ni faire du texte, ni faire une forme lisible. Règle : *sur `--c-paper`, toute forme jaune porte un contour `2px solid var(--c-ink)`, et le jaune n'y est jamais du texte.* Ailleurs — c'est-à-dire sur le fond noir, soit 90% du site — le jaune est la couleur la plus lisible de la palette (12,10:1).

### 3.4 États système

Réutilisation stricte, aucune couleur nouvelle : succès = `--line-1`, erreur = `--line-5`, information = `--line-2`, focus = `--c-text` (ou `--c-ink` sur surface claire et sur aplat coloré).

### 3.5 Combinaisons INTERDITES

1. **`#FFFFFF` où que ce soit.** Le blanc du site est `--c-text`.
2. **Texte clair sur une couleur de ligne** (1,3 → 2,3:1). Un aplat coloré ne porte que `--c-ink`.
3. **Couleur du §3.2 sur une surface claire** → utiliser le §3.3.
4. **Couleur du §3.3 sur le fond noir** (vert 1,8:1, bleu 2,4:1, magenta 2,1:1, rouge 2,7:1). Jamais.
5. **Jaune en texte sur `--c-paper`** (1,42:1), et **forme jaune sur `--c-paper` sans contour noir 2px**.
6. **Une couleur de ligne sur une autre couleur de ligne.** Le seul séparateur entre deux lignes est le noir de fond.
7. **`--c-rule` en texte**, quel que soit le fond (3,36:1).
8. **`--c-rule-soft` comme séparateur porteur de sens** (1,31:1) — décoratif uniquement.
9. **Plaque `--c-surface` sans bordure `--c-rule`** (1,16:1 : elle est invisible).
10. **`--c-text-2` sous 16px** — plancher tenu, on ne descend pas.

### 3.6 Règle de quantité (priorité lisibilité)

- **Une seule couleur de ligne dominante par écran**, hors accueil. Une 2ᵉ n'apparaît que sur un lien de renvoi vers une autre rubrique.
- **La pastille ne se répète pas.** Elle n'existe qu'à trois endroits : la navigation, la légende du footer, et l'en-tête de rubrique — plus les composants « ligne » qui en font leur sujet (terminus de l'atelier, stations des services). Partout ailleurs — légende de photo, étiquette de plaque, cellule déjà colorée — elle est retirée. Multipliée, elle cesse d'être un repère et devient un semis de points colorés.
- **L'accueil est la seule page où les 5 lignes coexistent** — c'est le plan du réseau, sa raison d'être. Ailleurs, arc-en-ciel interdit.
- **Surface colorée ≤ 35% du premier écran, hors accueil.** Le plafond était de 20% tant que la couleur n'était qu'un accent. Depuis que la plaque de lecture est elle-même un aplat de la couleur de la rubrique, la couleur porte le contenu : le seuil est relevé. Il reste un plafond — au-delà de 35%, la page cesse d'être un plan sombre ponctué de couleur pour devenir une page colorée.
- **L'accueil est explicitement exempté de ce plafond.** Son hub *est* le plan du réseau : cinq cellules colorées ne peuvent pas tenir sous 20%. Mesuré à **32,6%**, et c'est voulu. La contrepartie : l'accueil ne porte aucun texte long, donc aucune fatigue de lecture.
- **Surface claire (`--c-paper`) : 15 à 35% du premier écran sur toute page portant du texte long.** En dessous, la lecture devient pénible ; au-dessus, on perd la DA. L'accueil et Réalisations en sont dispensés : ils ne portent que des textes courts.
- **Pas plus de 80% de noir *nu*.** « Nu » veut dire : sans plaque, sans couleur, sans image dans le champ de vision. Un écran à 82% de pixels noirs mais structuré par un trait de rubrique, un composant de ligne et deux plaques n'est pas nu — c'est le cas de `production.html`, et il est conforme. Un écran réellement nu est un écran mort.

**Valeurs mesurées** (premier écran, 1440 × 900, échantillonnage pixel) :

| Page | Couleur | Noir | Verdict |
|---|---|---|---|
| index | 33,3% | 48,8% | ✅ exempté (plan du réseau) |
| studio | 20,4% | 63,8% | ✅ |
| services | 24,1% | 67,0% | ✅ — la page qui porte le plus de plaques |
| realisations | 1,3% | 76,1% | ✅ dispensée de plaque (§10.4) |
| atelier | 10,6% | 82,5% | ✅ noir structuré, non nu |
| contact | 20,9% | 69,7% | ✅ |

Ces chiffres sont reproductibles : capture des six pages en 1440 × 900, puis classement de chaque pixel vers la couleur de palette la plus proche (tolérance ~30 par canal).

---

## 4. Typographie — décision

### 4.1 On abandonne Space Grotesk. On passe à **Archivo**.

**Pourquoi.** Space Grotesk est une grotesque *à caractère* : `a` à queue, `t` asymétrique, `g` étroit, chasse large, hauteur d'x moyenne. Ces idiosyncrasies sont charmantes en titre isolé et deviennent du **bruit** dès qu'on empile des labels courts en capitales serrées — c'est-à-dire exactement 80% du texte d'un système signalétique. Le métro de New York repose sur une neutralité absolue : la fonte disparaît, l'information reste.

**Argument renforcé par le fond noir :** les fontes à contraste de fût marqué (Space Grotesk en fait partie) voient leurs déliés se boucher optiquement en clair-sur-sombre. Archivo a des fûts réguliers et des terminaisons horizontales : elle tient le clair-sur-sombre sans épaissir.

**Archivo** (Omnibus-Type, SIL OFL, Google Fonts, variable `wght 100–900` + `wdth 62–125`) est une grotesque néo-américaine conçue **pour l'imprimé de forte densité et la signalétique**. Hauteur d'x haute, chasse compacte, aucun maniérisme. Elle serre magnifiquement en `700` avec un tracking négatif — c'est le rendu « 14 St – Union Sq » de la réf. 1. L'axe `wdth` donne gratuitement un condensé pour les cellules Bloomberg de l'accueil, sans deuxième famille.

**Alternatives écartées :** Helvetica Now / Neue Haas Grotesk (payantes, et copie trop littérale de la réf.) · Inter (tic d'IA, dessinée pour l'UI, sans autorité en gros corps) · Roboto (trop générique) · Public Sans (trop Franklin, trop « administration US »).

**Une seule famille sur tout le site. Pas de mono, pas de serif, pas d'italique.** Chiffres en `font-variant-numeric: tabular-nums` partout (prix, dates, numéros de ligne).

**Chargement.** Archivo Variable en local, `woff2`, `font-display: swap`, sous-ensemble `latin` + `latin-ext`. `preload` du seul fichier variable. Les six `.woff2` de Space Grotesk sont supprimés (–180 ko).

```
/fonts/Archivo-Variable.woff2        (wght 100–900, wdth 62–125)   ← à télécharger
/fonts/Archivo-Italic-Variable.woff2 → NE PAS CHARGER
```

Fallback stack : `"Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif`.

**Rendu obligatoire en clair-sur-sombre** — sans ça, le texte paraît gras et bave :

```css
body {
  -webkit-font-smoothing: antialiased;   /* affine le texte clair sur sombre (macOS/iOS) */
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
/* Sur plaque pleine, on revient au rendu par défaut : le texte sombre sur
   clair n'a pas besoin d'être affiné, l'antialiasing l'amaigrirait. */
.plate--solid, .plate--line { -webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto; }
```

### 4.2 Échelle — mobile-first, `clamp()`

Toutes les valeurs de corps sont **relevées d'un cran par rapport à la v1.0** : c'est la compensation standard du fond sombre.

| Token | `clamp()` | Rendu 375px → 1440px | Poids | Interlignage | Tracking | Casse |
|---|---|---|---|---|---|---|
| `--fs-display` | `clamp(2.75rem, 1.30rem + 6.20vw, 6.50rem)` | 44 → 104px | 700 | 0.92 | -0.035em | Capitales |
| `--fs-h1` | `clamp(2.25rem, 1.55rem + 3.00vw, 4.50rem)` | 36 → 72px | 700 | 0.95 | -0.030em | Capitales |
| `--fs-h2` | `clamp(1.75rem, 1.32rem + 1.85vw, 3.00rem)` | 28 → 48px | 700 | 1.02 | -0.025em | Casse phrase |
| `--fs-h3` | `clamp(1.375rem, 1.20rem + 0.75vw, 2.00rem)` | 22 → 32px | 600 | 1.15 | -0.020em | Casse phrase |
| `--fs-plate` | `clamp(1.125rem, 1.02rem + 0.45vw, 1.50rem)` | 18 → 24px | 700 | 1.10 | -0.020em | Casse phrase |
| `--fs-lead` | `clamp(1.125rem, 1.06rem + 0.28vw, 1.375rem)` | **18 → 22px** | 500 | 1.55 | 0 | Casse phrase |
| `--fs-body` | `clamp(1.0625rem, 1.03rem + 0.16vw, 1.125rem)` | **17 → 18px** | 400 | **1.65** | **+0.005em** | Casse phrase |
| `--fs-small` | `0.9375rem` | **15px fixe** | 400 | 1.55 | +0.005em | Casse phrase |
| `--fs-label` | `0.8125rem` | **13px fixe** | 600 | 1.20 | **+0.16em** | CAPITALES |

**Règles absolues**

- **Plancher de lecture : 17px sur fond noir.** Sur plaque claire (`--c-paper`), 16px est toléré — c'est la seule dérogation. Aucun paragraphe, aucune réponse de FAQ, aucun label de formulaire en dessous.
- **Poids du corps : 400, jamais moins.** Sur fond sombre, `300` se désagrège. `500` est réservé au chapô.
- **Tracking positif léger (+0.005em) sur tout texte courant clair-sur-sombre.** L'irradiation resserre optiquement les lettres ; on rouvre.
- **13px (`--fs-label`) est la seule taille sous 15px autorisée**, uniquement en capitales + `600` + `0.16em` de tracking, sur une ligne, ≤ 6 mots.
- **Capitales : maximum 6 mots consécutifs.** Un paragraphe en capitales est interdit.
- **Longueur de ligne : 55–62 caractères** (`max-width: 60ch`). Plus court que la v1.0 : sur fond sombre, le retour à la ligne est plus difficile à suivre.
- **Pas de texte justifié. Pas de césure automatique** sauf sur les titres de cellule du hub (`hyphens: auto`, déjà en place, à conserver).
- Le tracking négatif ne s'applique **qu'à partir de 22px**. En dessous, tracking `+0.005em` ou 0.

### 4.3 Hiérarchie type d'une section

```
LABEL 13px CAPS +0.16em    ← --c-text-2, ou couleur de ligne (toutes ≥ 6.9:1)
Titre h2 28→48px 700       ← --c-text
Chapô 18→22px 500          ← --c-text, max 60ch
Corps 17→18px 400 l:1.65   ← --c-text sur noir, --c-ink sur plaque claire, max 60ch
Méta 15px 400              ← --c-text-2
```

---

## 5. Système signalétique — les 4 composants

C'est le cœur exploitable. Rien d'autre n'est autorisé comme « élément décoratif ».

### 5.1 Pastille de ligne — `.dot`

**Disque plein, sans chiffre.** Unité atomique du système : nav, cellules du hub, en-tête de page, footer, liens inter-rubriques.

> **Révision.** Cette section prescrivait un chiffre de 1 à 5 dans chaque pastille. Il est retiré. Raison : la pastille doit s'inverser selon son fond — disque coloré sur le noir, disque d'encre sur un aplat de couleur — et le chiffre changeait de valeur avec elle. Sur l'accueil, le même « 3 » apparaissait en noir-sur-jaune dans la barre et en jaune-sur-noir dans la grille : un seul composant lu comme deux objets différents. Sans chiffre, il ne reste qu'une constante — un disque, à la couleur de sa ligne — et le système redevient lisible d'un coup d'œil.
>
> **Accessibilité maintenue.** La règle §9.2.5 (« l'information n'est jamais portée par la seule couleur ») tient toujours : chaque pastille est accompagnée de son libellé texte, et toutes portent `aria-hidden="true"` — elles sont purement décoratives. La numérotation des lignes subsiste là où elle se lit vraiment : dans le texte (« Station 2.1 », « La ligne 2, arrêt par arrêt »).
>
> Seule exception conservée : la pastille neutre du logo, qui porte le `®` de Memories.

| Variante | Ø | Taille du chiffre | Usage |
|---|---|---|---|
| `.dot--xs` | **20px** | 11px / 700 | Inline dans un paragraphe, footer |
| `.dot` | **32px** | 16px / 700 | Défaut : listes, cartes, nav desktop |
| `.dot--tap` | **44px** | 22px / 700 | Toute pastille **cliquable** (cible tactile minimale) |
| `.dot--hero` | **64px** | 32px / 700 | Une seule par page, en tête du `h1` |

Specs : `border-radius: 50%`, `display: grid; place-items: center`, `line-height: 1`, `letter-spacing: 0`, `font-variant-numeric: tabular-nums`, `flex-shrink: 0`, `aspect-ratio: 1`.

- **Sur fond noir** (cas par défaut) : fond = `--line-N` du §3.2, chiffre = `--c-ink`. Aucun contour. Aucune exception, jaune compris.
- **Sur plaque claire** : fond = `--line-N-ink` du §3.3, chiffre = `--c-paper`. **Pastille jaune : contour `2px solid var(--c-ink)` obligatoire.**
- **Pastille neutre** (Memories, hors rubrique) : fond `--c-text`, glyphe `®` en `--c-ink`.
- **Aucun `box-shadow` de type lueur.** Une pastille colorée sur noir ne « rayonne » pas.

### 5.2 Plaque — `.plate`

Le bloc à coins arrondis de la réf. 1. Il remplace **toutes** les cartes du site actuel. Deux matières, trois usages.

| Variante | Fond | Texte | Bordure | Usage |
|---|---|---|---|---|
| `.plate` | `--c-surface` | `--c-text` | **`2px solid var(--c-rule)` — obligatoire** | Bloc court : coordonnées, méta, encart ≤ 4 lignes |
| `.plate--solid` | `--line-N`, plein | `--c-ink` | aucune | **Tout texte long.** Voir la règle ci-dessous |
| `.plate--line` | `--line-N`, plein | `--c-ink` | aucune | Bloc CTA — même matière que `.plate--solid` |

**Règle de la plaque de lecture — non négociable :**
> **Tout bloc de texte courant de plus de 6 lignes (≈ 400 caractères) est posé sur une `.plate--solid`.**
> Corps de page « services », récit du studio, réponses de FAQ, mentions, formulaire. Le fond noir nu porte les titres, la navigation et les images — pas les paragraphes.

> **Révision — la plaque de lecture est un aplat plein à la couleur de la rubrique, texte encre.**
> Elle a d'abord été crème (texte encre), puis brièvement un verre dépoli teinté (texte clair). Elle est désormais un aplat plein de la couleur de la ligne, avec le texte en encre.
>
> **Contraste** : l'encre tient de **6,76:1** (rouge) à **11,78:1** (jaune) — AAA sur les cinq lignes. Les textes secondaires sont de l'encre atténuée à **78 %**, plancher mesuré : en dessous, le rouge et le bleu passent sous 4,5:1.
>
> **Ce que ça règle** : la lecture longue revient en sombre-sur-clair, la disposition la moins fatigante — exactement ce que visait la plaque crème d'origine. La réserve posée à l'étape « verre » tombe.
>
> **Ce que ça simplifie** : la plaque de lecture et le bloc CTA deviennent la même matière, une seule règle pour les deux. Et le jaune de la ligne 3, qui imposait toute une série d'exceptions sur la plaque crème, n'en demande plus aucune.
>
> **Ce qui reste vrai** : les **champs de saisie gardent un fond crème neutre** (§9.2.8). Sur un aplat coloré, un champ de la même teinte que son cadre ne se lit pas comme une zone de saisie — et c'est le seul endroit du site où l'on tape. Ils portent `color-scheme: light` pour que leurs contrôles natifs suivent.

Specs communes :
- `border-radius: 16px` (< 768px) → `20px` (≥ 768px)
- Padding : `20px` → `24px` → `32px` selon le breakpoint
- Titre en `--fs-plate` / 700 / -0.02em, sur 1 à 2 lignes maximum
- Sous la ligne de titre : rangée de pastilles `.dot--xs` ou `.dot`, `gap: 8px`
- **Zéro ombre. Zéro dégradé. Zéro lueur.** Le contraste de valeur suffit.
- **Une plaque ne contient jamais une autre plaque.**
- Sur une plaque pleine, tout accent — trait, pastille, point de station, bouton — passe en **encre** : à la couleur de la ligne, il serait invisible sur son propre fond.

### 5.3 Trait de ligne — `.rule`

Le séparateur du système. Trait horizontal plein, à bouts arrondis. **Règle Vignelli : `border-radius = épaisseur / 2`.**

| Token | Épaisseur | `border-radius` | Usage |
|---|---|---|---|
| `--rule-thin` | **4px** | `2px` | Séparateur d'items dans une liste |
| `--rule` | **8px** | `4px` | Séparateur de section — le défaut |
| `--rule-bold` | **14px** | `7px` | Barre de rubrique en tête de page, une seule par page |

- Couleur : couleur de ligne de la page (§3.2 sur noir, §3.3 sur plaque claire), ou `--c-rule` si inactif.
- Longueur : soit pleine largeur du conteneur, soit une fraction franche (25% / 50%). Jamais de largeur arbitraire.
- **Coudes** : quand un trait tourne (uniquement dans le SVG de la ligne d'atelier et du hub), rayon extérieur = **2 × épaisseur**, angles à **0° / 45° / 90° exclusivement**.
- **Aucun texte ne se pose jamais sur un trait.** Le trait est un objet vide — c'est la règle de la carte de 1972.
- **Point de station** : cercle plein `--c-text` de 12px posé sur le trait (l'inverse du poster réf. 3, la même fonction). Sur plaque claire, il passe en `--c-ink`.

### 5.4 Flèche directionnelle — `.arrow`

SVG 24×24, `stroke-width: 3`, `stroke-linecap: square`, `stroke-linejoin: miter`, `currentColor`. Angles autorisés : **0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°** — huit orientations, comme sur un quai. Pas de chevron fin, pas de flèche courbe, pas de glyphe Unicode (`→` a une chasse irrégulière selon la fonte).
Usage : fin de cellule, lien « suite du trajet », retour en haut. Elle translate de 4px au survol, jamais plus.

---

## 6. Layout, grille et espace

### 6.1 Rythme — échelle 4/8

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160` px. **Aucune valeur hors échelle**, sauf les demi-pixels de bordure.

- Gouttière de page : `16px` → `32px` (≥768) → `48px` (≥1024)
- Espace intra-bloc : 8 / 12 / 16
- Espace inter-bloc : 24 / 32 / 48
- Padding de section : `clamp(72px, 10vw, 144px)` en vertical — **plus généreux que la v1.0** : le noir a besoin de plus d'air pour ne pas écraser.
- Gap de grille : `16px` mobile → `24px` desktop (sauf hub d'accueil : voir 6.3)

### 6.2 Breakpoints

| Nom | Valeur | Colonnes |
|---|---|---|
| `sm` | `480px` | 4 |
| `md` | `768px` | 8 |
| `lg` | `1024px` | 12 |
| `xl` | `1280px` | 12 (conteneur figé) |

`--max-width: 75rem` (1200px) pour le contenu. `--max-text: 60ch` pour tout paragraphe.
Le hub d'accueil et le footer peuvent passer en pleine largeur (`100vw`).

### 6.3 Grille du hub d'accueil — modèle Bloomberg

Seule zone dense du site. Elle remplace la grille de tuiles actuelle.

- `display: grid`, **`gap: 0`** — les cellules se touchent, les filets font la séparation
- Colonnes : `repeat(2, 1fr)` mobile · `repeat(4, 1fr)` ≥768 · `repeat(6, 1fr)` ≥1024
- Séparation : `2px solid var(--c-rule)` en `border-right` + `border-bottom` sur chaque cellule (`box-shadow: inset` si besoin d'éviter le double filet). **`--c-rule` et pas `--c-rule-soft`** : à 3,36:1, la grille se lit ; en dessous elle s'efface.
- Hauteur de cellule : `min-height: 96px` mobile → `140px` ≥768 → `168px` ≥1024
- Chaque cellule contient un label court + un mot ou un groupe court en `--fs-h3` à `--fs-h2`, aligné en bas à gauche. **Pas de pastille** : la case est déjà à la couleur de sa rubrique, un disque posé dessus serait soit invisible (s'il est coloré), soit un rond noir sans fonction. La pastille sert à identifier une ligne sur un fond neutre — elle n'a rien à faire sur la ligne elle-même (§5.1)
- **Répartition des valeurs** (adaptée au fond noir) : **5 cellules colorées** (une par rubrique, texte `--c-ink`) · **2 cellules claires** `--c-paper` (texte `--c-ink`) qui portent le manifesto court et un chiffre-clé · **le reste en fond noir**, texte `--c-text`. Cible : 50% noir, 30% couleur, 20% clair.
- 1 à 2 cellules accueillent une **micro-image carrée** (assets `gallery-*.jpg`), coins vifs, `object-fit: cover`, sans texte dessus — exactement le procédé Bloomberg.
- **Largeur variable des mots** : jouer sur l'axe `wdth` d'Archivo (`font-stretch: 75%` à `100%`) pour que le mot remplisse sa case, **jamais** sur des tailles arbitraires.
- C'est **le seul écran du site où les 5 couleurs coexistent** — il est le plan du réseau.

### 6.4 Coins et bordures — règle unique

| Élément | Rayon |
|---|---|
| Plaque, bloc CTA, accordéon | `16px` / `20px` ≥768 |
| Trait `.rule` | `épaisseur / 2` |
| Pastille, bouton pill | `50%` / `999px` |
| Champ de formulaire, bouton rectangulaire | `8px` |
| **Image, cellule de grille, aplat de section** | **`0`** |

Le contraste vif/arrondi est intentionnel : les blocs de signalétique sont arrondis, la matière (photo, grille) est coupée net. **Aucun autre rayon n'existe.**

Bordures : `2px` (structure, plaque sombre, cellule de grille) ou `1.5px` (champ de formulaire au repos). Jamais `1px` — sur fond noir un filet de 1px disparaît sur écran non-Retina. Jamais `3px` hors focus.

---

## 7. Imagerie et matières

- **Photo uniquement.** Pas d'illustration, pas de 3D, pas d'icône décorative. Le studio fait du textile : on montre du textile, des gens, l'atelier.
- **Coins vifs, sans exception.** Une photo n'est jamais arrondie, jamais détournée, jamais en cercle.
- **Ratios autorisés : 1:1, 4:5, 3:2, 16:9.** Rien d'autre. Une grille de photos mélange au maximum deux ratios.
- **Traitement** : couleurs naturelles, contraste soutenu, pas de filtre coloré, pas de duotone, pas de grain ajouté. Le studio vend de la couleur textile — on ne la trahit pas.
- **Photos sur fond noir — deux règles propres au sombre :**
  1. **Aucune photo à fond blanc ou très clair en pleine largeur.** Un aplat clair de grande taille sur fond noir éblouit. Si l'image est claire, elle est recadrée serré ou placée dans une cellule de grille bornée.
  2. **Aucun contour clair autour d'une photo.** L'image touche le noir directement. Un liseré blanc autour d'une image sur fond noir crée un halo.
- **Aucune ombre portée sur aucun élément.** `box-shadow` n'est autorisé que pour le contour intérieur de la pastille jaune sur plaque claire (`inset`) et pour le focus.
- **Aucune texture, aucun bruit, aucun motif, aucun dégradé de fond.** Le noir est plat.
- **Texte sur image : interdit**, sauf posé dans une `.plate` opaque superposée.
- Légende de photo : `--fs-small` / `--c-text-2`, alignée à gauche sous l'image. **Sans pastille** : la page porte déjà sa couleur de rubrique en tête, et un point coloré devant chaque légende multipliait les petites taches de couleur sans rien apprendre au lecteur.
- Chaque image porte un `alt` descriptif, `loading="lazy"` (sauf la première de l'accueil), `width`/`height` explicites.

---

## 8. Mouvement

**Principe : le site ne s'anime pas, il se signale.** Une animation ne se déclenche que pour confirmer une action ou révéler un chemin.

### 8.1 Durées et courbes

```
--dur-fast:  120ms   couleur, opacité, changement d'état
--dur-base:  200ms   survol, translation, flèche
--dur-slow:  320ms   panneau, menu mobile, accordéon
--dur-line:  480ms   tracé d'un trait de ligne (plafond absolu)

--ease-out:    cubic-bezier(0.20, 0.80, 0.20, 1)   entrées, survols
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)      panneaux
--ease-line:   linear                              tracé de trait uniquement
```

Règle : **la sortie est toujours plus rapide que l'entrée** (`--dur-fast` en sortie de survol). Le CSS actuel le fait déjà sur `.tile` — on généralise.

### 8.2 Ce qui bouge

| Élément | Animation | Durée / courbe |
|---|---|---|
| `.rule` à l'entrée en vue | `transform: scaleX(0 → 1)`, origine gauche | 480ms `--ease-line` |
| `.dot` cliquable au survol | `scale(1 → 1.06)` | 200ms `--ease-out` |
| `.arrow` au survol du parent | `translateX(4px)` | 200ms `--ease-out` |
| `.plate` cliquable au survol | bordure `--c-rule` → couleur de ligne | 200ms `--ease-out` |
| `.plate--solid` cliquable au survol | fond `--line-N` → `--c-text` | 200ms `--ease-out` |
| Cellule de hub au survol | fond noir → couleur de ligne + texte → `--c-ink` | 200ms `--ease-out` |
| Lien de nav au survol | soulignement 2px `scaleX(0 → 1)` origine gauche | 200ms `--ease-out` |
| Menu mobile | `opacity` + `translateY(-8px → 0)` | 320ms `--ease-in-out` |
| Accordéon FAQ | `grid-template-rows: 0fr → 1fr` | 320ms `--ease-in-out` |

**Spécifique au fond noir :** aucune transition ne fait passer une grande surface du noir au clair (ou l'inverse) — un flash de luminance en plein écran est agressif. Les bascules de valeur sont limitées aux éléments **inférieurs à 25% du viewport**.

### 8.3 Ce qui ne bouge JAMAIS

Le texte courant (pas d'apparition mot à mot ni lettre à lettre) · les photos (pas de parallaxe, pas de zoom au survol, pas de Ken Burns) · le fond de page · la barre de navigation (pas de masquage au scroll) · les pastilles au scroll · les chiffres (pas de compteur animé) · aucun bandeau défilant infini · aucun curseur personnalisé · aucun effet de « traînée » · **aucune lueur pulsante sur un élément coloré**.

Le `reveal` au scroll existant est **conservé mais limité** : `opacity 0 → 1` + `translateY(12px → 0)`, 320ms, **une fois**, sur les blocs seulement — jamais sur le texte à l'intérieur.

### 8.4 Accessibilité du mouvement

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .rule { transform: none !important; }
  .reveal { opacity: 1 !important; transform: none !important; }
}
```

---

## 9. Lisibilité — règles non négociables

C'est la demande n°1 du client, et le fond noir la rend **plus** exigeante, pas moins. Ces règles priment sur toute considération esthétique.

### 9.1 Les cinq compensations du fond sombre

Ce sont elles qui rendent le choix « noir partout » tenable. Aucune n'est optionnelle.

1. **Tout texte long va sur une plaque pleine** (`.plate--solid`, §5.2) : texte encre sur l'aplat coloré de la rubrique. Un paragraphe de 15 lignes en clair-sur-sombre est un paragraphe qu'on ne lit pas jusqu'au bout.
2. **Blanc cassé `#EDEAE3`, jamais `#FFFFFF`.** Le blanc pur halote et fatigue (§3.1).
3. **Corps à 17–18px, interlignage 1.65, tracking +0.005em.** Un cran au-dessus du réglage fond clair.
4. **Longueur de ligne 60ch maximum.** Le retour à la ligne est plus dur à suivre en clair-sur-sombre.
5. **Poids 400 minimum pour le corps, antialiasing activé.** Jamais `300` ; jamais de graisse fine en clair-sur-sombre.

### 9.2 Règles générales

1. **Texte : 17px minimum sur fond noir**, 16px toléré uniquement sur plaque claire. 15px pour les légendes et méta. 13px seulement en label capitales.
2. **Contraste : AA partout** (4,5:1 texte, 3:1 gros texte et composants d'interface). Toute nouvelle paire est vérifiée avant d'être codée. Les paires du §3 sont toutes calculées.
3. **La couleur est INTERDITE sur** : corps de texte, chapô, légendes, labels de formulaire, placeholders, textes d'aide, messages d'erreur détaillés, liens à l'intérieur d'un paragraphe, tout texte de plus de 2 lignes. Elle reste autorisée sur les labels courts et les chiffres — toutes les lignes passent ≥ 6,9:1 sur noir.
4. **Un lien dans un paragraphe** = même couleur que le texte + `text-decoration: underline` `2px` `text-underline-offset: 3px`. Au survol : fond couleur de ligne + texte `--c-ink`, pas un simple changement de teinte.
5. **L'information n'est jamais portée par la seule couleur.** Une pastille porte toujours son chiffre. Un état d'erreur porte toujours un texte.
6. **Cibles tactiles : 44 × 44px minimum**, 8px d'écart minimum entre deux cibles adjacentes.
7. **Focus visible sur tout élément interactif**, sans exception :
   ```css
   :focus-visible {
     outline: 3px solid var(--c-text);
     outline-offset: 3px;
     border-radius: 4px;
   }
   /* Sur surface claire ou aplat coloré, l'anneau passe en encre */
   .plate--solid :focus-visible,
   .plate--line :focus-visible,
   [class*="cell--line"] :focus-visible { outline-color: var(--c-ink); }
   ```
   `outline: none` sans remplacement = bug bloquant.
8. **Formulaires sur plaque pleine, champs crème.** Le formulaire de contact est intégralement posé sur une `.plate--solid` : libellés et accents en `--c-ink`, mais **fond de champ crème neutre** `#EAE5DA` avec bordure `2px` `--c-field-border` (`#7B7669`, 3,61:1 sur ce fond) et texte `--c-ink`. Deux raisons de garder les champs neutres plutôt qu'à la couleur de la plaque : un champ de la même teinte que son cadre ne se lit pas comme une zone de saisie, et **aucun champ de saisie ne va sur fond sombre** — la saisie en clair-sur-sombre augmente les erreurs de frappe. Les champs portent `color-scheme: light` pour que leurs contrôles natifs (calendrier, remplissage automatique) suivent leur fond et non celui de la page.
9. **Une seule idée par bande horizontale.** Pas de colonne latérale sur mobile.
10. **Zéro texte sur photo** sans plaque opaque.
11. **Hiérarchie de titres respectée** : un seul `h1` par page, pas de saut de niveau.
12. **`prefers-reduced-motion` et `prefers-contrast: more` gérés** :
    ```css
    @media (prefers-contrast: more) {
      :root {
        --c-text:   #FFFFFF;
        --c-text-2: #D6D0C4;
        --c-rule:   #8A8478;
      }
    }
    ```
13. **Pas de bascule de thème clair.** Le site a une seule identité. `color-scheme: dark` est déclaré pour que les contrôles natifs (scrollbar, autofill, sélecteur de date) suivent — sans ça, un `<select>` natif s'affiche en blanc au milieu du noir.

---

## 10. Application page par page

### 10.1 `index.html` — L'ACCUEIL

- **Fond noir plein écran** (l'accueil actuel est déjà sombre : c'est la page qui bouge le moins).
- **Hero** : `--fs-display` en capitales, `--c-text`, aligné à gauche, max 3 lignes. « Bien plus que du textile. Une identité qui se porte. » Au-dessus : label 13px caps `PRODUCTION TEXTILE — BRAND IDENTITY — LAUSANNE`. Sous le titre : un `--rule-bold` en `--c-text` sur 50% de largeur.
- **Hub** = grille de cellules §6.3. Les 5 rubriques, chacune avec sa couleur. **Seule vue où les 5 rubriques coexistent.**
- **Dans une case, le nom de la rubrique est le gros ; la phrase est le petit.** L'inverse était en place — la phrase en `--fs-h2`, le nom en micro-typo au-dessus — et c'est ce qui a fait sauter la grille sur mobile : aucune case de la largeur d'un pouce ne porte « Design, production, communication » sans le couper. On navigue en cherchant un nom, pas un slogan.
- **Cases inégales, jamais six identiques** : une large (la rubrique vitrine), deux moitiés, la photo en bande, deux moitiés. C'est le principe de toute grille de tuiles qui tient — la régularité parfaite se lit comme un tableau, pas comme une entrée.
- **Pas de légende sous le hub.** Elle a existé puis a été retirée : le hub *est* la légende — cinq cases, cinq couleurs, cinq noms, en grand. La répéter en miniature juste en dessous faisait apparaître la même rangée de pastilles deux fois sur un seul écran.
- La légende a également été retirée du footer (demande client) : sur les pages intérieures, les rubriques sont déjà portées par la barre de navigation (§10.7).
- **Outro manifesto** : `.plate--solid` pleine largeur, texte `--c-ink` en `--fs-h2`, `©26` en haut à droite. L'accueil n'appartenant à aucune rubrique, `--line` y vaut `--c-text` : la plaque y est donc **crème**, et reste l'unique grande surface claire de la page — elle marque le point d'arrivée.
- Le mécanisme `100svh` du premier écran est **conservé** (desktop ≥768 et ≥40rem de haut).

> **Révision — le titre ne se sacrifie jamais.** Sur mobile, le `h1` était *masqué visuellement* pour faire tenir les six cases dans le premier écran. Une demi-colonne de 145px ne peut pas porter la phrase « Design, production, communication » : elle se coupait en « COMMUNICA-TION », et « VOLUME » en « VO-LUME ». On amputait le message d'accueil pour sauver une grille qui ne tenait pas debout. Le titre est rétabli **et** le quadrillage conservé : ce qui l'a rendu tenable, c'est d'avoir mis le nom de la rubrique en gros à la place de la phrase, et d'avoir lié le corps à la largeur de la case.

> **Le corps des titres de case suit la largeur de LA CASE** (`clamp(1.25rem, 8.5cqw, --fs-h2)` sur un conteneur `inline-size`), jamais celle de la fenêtre. « COMMUNICATION » fait huit fois son corps en largeur ; or une case peut être large ou étroite à largeur de fenêtre identique, selon le nombre de colonnes et selon qu'elle en occupe une ou deux. Les points de rupture devinaient cette largeur et se trompaient. **Aucune césure** (`hyphens: none`) : un mot coupé en deux sur une case d'accueil se lit comme un défaut.

> **L'axe de chasse d'Archivo doit être servi.** `font-stretch: 88%` — le mécanisme prévu au §6.3 pour faire tenir les mots longs — n'agit que si la fonte est chargée **avec son axe `wdth`**. Sans lui, la déclaration est ignorée en silence et la grille se met à couper les mots. La feuille de style de la fonte, dans le `<head>` de chaque page, doit demander `Archivo:wdth,wght@62..125,400..700`.

### 10.2 `studio.html` — LIGNE 1 (vert `#3ECF6E`)

- En-tête : `.dot--hero` verte « 1 » à gauche du `h1` en `--c-text`, puis `--rule-bold` vert pleine largeur.
- Récit du studio : **posé sur une `.plate--solid`** verte (texte long → règle §5.2). Les `--rule` internes y passent en encre.
- Le passage « né au cœur de Memories Store » sort de la plaque : bande noire pleine largeur, titre `--fs-h2` en `--c-text`, photo `manifesto-piece.jpg` en cellule adjacente coins vifs. C'est la respiration entre deux zones de lecture.
- CTA de fin : `.plate--line` verte, texte `--c-ink`.

### 10.3 `services.html` — LIGNE 2 (bleu `#5B9DFF`)

> **Révision — lisibilité mobile.** Les trois métiers étaient trois `.plate--solid` bleues reliées par un trait vertical de 8px en gouttière gauche. Sur 390px, ce trait (44px de gouttière) et les marges de la plaque ne laissaient que ~290px au texte : la colonne de lecture tombait sous les 30 caractères, chaque prestation se cassait en trois lignes, et les trois pavés bleus faisaient 2500px d'affilée. Le dispositif a été retiré.

- Les trois métiers (design / production / communication) = **trois stations sur une même ligne**. Rendu : trois blocs posés **sur le fond noir**, chacun ouvert par un **segment de ligne horizontal** — `--rule-mid` (8px) à la couleur de la rubrique, pleine largeur, avec un **point de station** (`.station`, 12px, `--c-text`) posé dessus. Ni plaque, ni carte, ni trait vertical.
- **Le point de station glisse d'un métier au suivant** : un sixième, la moitié, cinq sixièmes. En descendant la page, on voit la rame avancer sur la ligne. C'est ce que disait le trait vertical, mais à l'horizontale — il ne coûte plus un pixel de largeur au texte, ce qui était tout le problème sur mobile.
- Le segment se trace à l'entrée en vue (`scaleX`, `--dur-line`, linéaire), puis le point apparaît. Même geste que la barre de rubrique (§8.3). La couleur vit sur un pseudo-élément et non sur le bloc : mise à l'échelle sur le bloc, la pastille se serait aplatie avec le trait.
- La numérotation des arrêts vit dans le texte (« Station 2.1 »), à la couleur de la rubrique (§5.1).
- Toute la largeur revient au texte. Sur ≥1024px, le bloc passe en deux colonnes : libellé de station + titre à gauche, descriptif et prestations à droite ; le segment, lui, court sur les deux.
- Les prestations (`.offer`) sont **les arrêts de ce métier** : un point de station à la couleur de la rubrique, l'intitulé en micro-typo capitale — la même que les cartouches de `.meta-bar` et de `.specs` —, la précision en dessous. Aucun filet entre les rangées : ce sont les points qui marquent le rythme, comme sur le plan.
- L'inversion habituelle s'applique (§5.1) : sur le segment coloré le point de station est crème pour s'en détacher ; sur le noir, il prend la couleur de la ligne.
- **Aucun numéro** sur les prestations : une énumération de trois à cinq entrées n'a pas besoin d'être comptée, et la numérotation est déjà portée par la station (« 2.1 », « 2.2 », « 2.3 »).
- La métaphore de la ligne n'est pas perdue pour autant : le trait continue de vivre sur `production.html`, où il a la place de se déployer.
- **L'aplat bleu ne subsiste que là où il compte** : le trajet en cinq arrêts et l'appel à l'action. Deux blocs de couleur par page, pas cinq — sinon la couleur ne signale plus rien.
- Process : liste ordonnée avec points de station, séparateurs `--rule-thin`, sur `.plate--solid`.
- FAQ : accordéon **sur le noir**, structuré au filet capillaire — voir l'exception documentée dans le README. Les réponses tiennent en deux ou trois lignes, elles ne relèvent pas de la lecture longue.

### 10.4 `realisations.html` — LIGNE 3 (jaune `#F6C700`)

- **C'est la page qui gagne le plus au fond noir.** Le jaune y est la couleur la plus lisible de la palette (12,10:1) — la contrainte de la v1.0 disparaît. Il peut faire du texte, des pastilles sans contour, des traits fins.
- En-tête : `.dot--hero` jaune (sans contour), `h1` en `--c-text`, `--rule-bold` jaune pleine largeur.
- Grille de cas : 2 colonnes ≥768, images en 4:5 coins vifs posées directement sur le noir, sous chaque image un titre `--fs-plate` en `--c-text` + 2 `.dot--xs` catégories. **Pas de plaque ici** : la page est visuelle, les textes sont courts.
- Un cas mis en avant occupe une bande pleine largeur en aplat jaune, texte `--c-ink`, image à droite. **Unique grande surface jaune du site**, plafonnée à 20% du viewport (§3.6).
- Galerie (`gallery-*.jpg`) : grille serrée, gap 8px, aucun survol coloré, aucun zoom.

### 10.5 `production.html` — LIGNE 4 (magenta `#FF7ACF`)

> **Révision — retour client.** La rubrique s'appelait « Atelier » et reposait sur « Lausanne × Portugal ». Le client a demandé de l'intituler *production textile* et de retirer toute mention du Portugal : il travaille avec **plusieurs usines**, dont aucune n'est nommée ici. Le concept ne repose donc plus sur une géographie mais sur une **échelle**.

- Concept fort : **le trajet d'une pièce, de l'atelier à la livraison.**
- Composant dédié, posé sur le fond noir : un trait magenta horizontal de 14px, une `.dot--tap` magenta à chaque extrémité (« ATELIER » / « LIVRAISON »), et 3 **points de station clairs** (`--c-text`, 12px) intermédiaires — les étapes de production : coupe, impression, finition. Labels 13px caps `--c-text-2` sous chaque point.
- C'est la page la plus proche de la carte de 1972 : trait coloré sur noir, labels clairs alignés à gauche.
- Sur mobile, le trait bascule en **vertical** — seul composant du site qui change d'orientation.
- Les deux échelles — l'atelier de Lausanne, le réseau d'usines partenaires — sont deux `.plate` sombres bordées, alignées en hauteur. **Aucune usine n'est nommée, aucun pays n'est cité** : la page ne promet que le standard, jamais une adresse.
- Photos d'atelier posées sur le noir, coins vifs.

### 10.6 `contact.html` — LIGNE 5 (rouge `#FF6B5E`)

- En-tête : `.dot--hero` rouge, `h1` en `--c-text`, `--rule-bold` rouge.
- **Formulaire intégralement sur `.plate--solid`** rouge (§9.2.8). Les accents y sont en encre : bordure `2px` du champ actif, trait d'erreur à gauche du champ (jamais du texte rouge seul), bouton d'envoi en encre pleine avec le libellé à la couleur de la plaque.
- Coordonnées dans une `.plate` sombre à bordure `--c-rule`, à côté du formulaire — le contraste plaque sombre / plaque claire distingue « information » et « action ».
- Confirmation d'envoi : bandeau `--line-1` (vert = succès), texte `--c-ink`, jamais un simple message inline.

### 10.7 Navigation (toutes pages)

- Barre fixe `--c-bg` **opaque**, `border-bottom: 2px solid var(--c-rule)`, hauteur 56px mobile / 64px desktop. **Pas de flou de fond, pas de translucidité** — sur fond noir, un `backdrop-filter` rend le texte qui défile derrière visible en fantôme.
- Logo : `Memories` en 700 `--c-text` + `®` en `.dot--xs` neutre + `Studio` en 13px caps `--c-text-2`.
- Liens desktop : `.dot--xs` colorée + libellé `--c-text` 16px. Page courante : la pastille passe en `.dot` 32px et un `--rule-thin` de sa couleur se trace sous le lien.
- Menu mobile : panneau `--c-bg` plein écran (opaque, jamais translucide), liens en `--fs-h2` `--c-text` — **pas colorés**, la couleur reste dans la pastille à gauche —, séparés par des `--rule-thin` en `--c-rule`.
- CTA « Lancer un projet » : bouton pill `--line-5` plein, texte `--c-ink`, hauteur 44px minimum.
- Footer : fond `--c-bg`, filet haut `2px --c-rule`. **Deux blocs seulement** — le lockup à gauche, la mention légale à droite. Ni légende des lignes, ni mention des lieux de production : retirées à la demande du client. Le footer ferme la page, il ne renavigue pas.

---

## 11. Conflits avec le code existant

Aucun `DESIGN.md` / `PRODUCT.md` n'existe dans le projet — ce document est la référence unique. Points de rupture :

| Fichier | Existant | Nouvelle DA | Gravité |
|---|---|---|---|
| `css/theme-light.css` | thème clair `#f2efe8` sur les pages intérieures | **Supprimé en tant que thème.** Le clair ne survit que dans la plaque de lecture, pas comme fond de page | **Majeur** — inversion des 5 pages intérieures |
| `css/space-grotesk.css` + `/fonts` | Space Grotesk variable (6 fichiers) | Remplacé par Archivo variable ; fichiers supprimés (–180 ko) | Majeur |
| `--pop-*` (`#ffd400`, `#4d9fff`, `#35d46f`, `#ff6fb5`, `#ff4b3e`) | 5 couleurs proches de la cible mais non calibrées | Remplacées par `--line-1..5` (valeurs vérifiées ≥ 6,9:1) + jeu `-ink` pour les plaques claires | Majeur |
| Textes longs des pages intérieures | posés directement sur le fond | **doivent passer dans une `.plate--solid`** — c'est le vrai chantier de contenu | Majeur |
| `--color-bg: #0c0b0a` (`css/base.css`) | fond accueil sombre | conservé dans l'esprit, **recalé sur `#0E0D0C`** et étendu à toutes les pages | Mineur |
| `--radius-card: 4px` / `14px` | deux rayons incohérents | échelle unique §6.4 | Moyen |
| `.tile` (bordure 1.5px + remplissage clip-path au survol) | tuiles espacées à bordures fines | cellules jointives à filets `2px --c-rule` (§6.3) | Moyen |
| `.nav` `backdrop-filter: blur(12px)` | flou translucide | **supprimé** — fond opaque + filet 2px (§10.7) | Moyen |
| `.section-ghost` (titre filigrane 14% d'opacité) | contraste ≈ 1,2:1 | **supprimé** — contraire à la règle de lisibilité | Moyen |
| Bordures `1px` | filets fins | passées à `2px` (invisibles sur noir en non-Retina) | Moyen |
| `.btn--primary` `box-shadow` au survol | ombre douce | supprimée (zéro ombre) | Mineur |
| `.section-label` `0.72rem` / `0.22em` | proche | calibré à `0.8125rem` / `0.16em` / 600 | Mineur |
| `.meta-list li::before { content: "+" }` | puce `+` | remplacée par `.dot--xs` | Mineur |
| `<html>` | pas de `color-scheme` | `color-scheme: dark` obligatoire (§9.2.13) | Mineur |

**Ordre de chantier recommandé :** tokens (§14) → typo Archivo → nav → accueil → **passage des textes longs en `.plate--solid`** → pages intérieures → formulaire → passe accessibilité (focus, contraste, `reduced-motion`).

---

## 12. Interdits — la liste

**Couleur**
1. `#FFFFFF`, où que ce soit. Le blanc du site est `--c-text` (`#EDEAE3`).
2. Fond de page clair. Le clair n'existe qu'en plaque de lecture, plafonnée à 35% d'un écran.
3. Plus d'une couleur de ligne dominante par écran (hors accueil).
4. Une couleur de ligne posée sur une autre couleur de ligne.
5. Texte clair sur un aplat coloré. Un aplat coloré ne porte que `--c-ink`.
6. Couleur du jeu clair (§3.2) sur une plaque claire, et inversement (§3.3 sur le noir).
7. Dégradés. Tous. Et en particulier le dégradé violet-bleu par défaut.
8. Couleur dans un corps de texte, un formulaire, une légende.
9. Pastel, teintes désaturées « earthy », teintes sombres. La palette est fermée : 8 neutres + 5 lignes + 5 variantes encre.
10. Un écran composé à plus de 80% de fond noir nu, sans plaque ni couleur.

**Forme**
11. Faux plan de métro en image de fond, en watermark, en pattern ou en SVG décoratif plein écran.
12. Ombres portées, glassmorphism, flou d'arrière-plan, **lueurs / `glow` / bordures lumineuses** (la tentation n°1 du fond noir).
13. Cartes dans des cartes. Une plaque n'en contient jamais une autre.
14. Plaque sombre sans bordure (invisible à 1,16:1).
15. Rayons hors de l'échelle §6.4. Pas d'image arrondie, pas de photo en cercle.
16. Bordures 1px. Icônes en trait fin (< 2px). Emoji.
17. Texte posé sur un trait coloré ou sur une photo nue.
18. Angles autres que 0/45/90° sur un trait.
19. Photo à fond clair en pleine largeur. Liseré clair autour d'une photo.

**Typo**
20. Inter, Poppins, Montserrat, Space Grotesk, toute serif, toute italique.
21. Deux familles typographiques.
22. Corps sous 17px sur fond noir (16px toléré sur plaque claire uniquement). Légende sous 15px. Label sous 13px.
23. Graisse `300` ou inférieure en clair-sur-sombre.
24. Paragraphe en capitales. Plus de 6 mots consécutifs en capitales.
25. Texte justifié. Texte centré au-delà de 3 lignes. Ligne de plus de 62 caractères.
26. Titres en `800`/`900`.
27. Titre filigrane à faible opacité (`.section-ghost` actuel).
28. **Bloc de texte de plus de 6 lignes posé directement sur le fond noir.**

**Mouvement**
29. Parallaxe, zoom au survol d'image, curseur personnalisé, bandeau défilant infini.
30. Apparition du texte lettre par lettre ou mot par mot.
31. Compteurs animés, barres de progression décoratives.
32. Toute transition > 480ms.
33. Nav qui se masque au scroll.
34. Bascule de luminance sur plus de 25% du viewport. Lueur pulsante.

**Marque**
35. Reproduire le disque MTA, les hex officiels MTA, Helvetica, ou les lettres de lignes new-yorkaises (A, C, E, N, Q, R…). Nos lignes sont numérotées 1 à 5 et n'appartiennent qu'à Memories.

---

## 13. En une phrase

> **La carte de 1972 : un fond noir chaud, cinq couleurs qui ne servent qu'à dire où l'on est, des panneaux clairs partout où il y a vraiment à lire — et rien qui bouge sans raison.**

---

## 14. Tokens CSS — prêts à copier-coller

À placer dans `css/base.css`, en remplacement du `:root` actuel.

```css
:root {
  color-scheme: dark;

  /* ============ NEUTRES ============ */
  --c-bg:         #0E0D0C;  /* fond de page — unique, noir chaud            */
  --c-surface:    #1F1D1B;  /* plaque sombre, champ — 1.16:1, BORDURE REQUISE */
  --c-text:       #EDEAE3;  /* texte principal      — 16.16:1 sur bg  (AAA) */
  --c-text-2:     #A9A296;  /* texte secondaire     —  7.67:1 sur bg  (AAA) */
  --c-rule:       #6B655A;  /* filets, bordures     —  3.36:1, jamais du texte */
  --c-rule-soft:  #2A2724;  /* filet décoratif      —  1.31:1, ne sépare rien  */
  --c-paper:      #F4F1EA;  /* plaque de lecture    — 17.21:1 sur bg        */
  --c-paper-2:    #EAE5DA;  /* fond de champ sur plaque claire              */
  --c-field-border:#7B7669; /* bordure de champ     —  3.61:1 sur paper-2   */
  --c-ink:        #111110;  /* texte sur clair      — 16.75:1 sur paper     */

  /* ============ LIGNES — sur fond noir (jeu par défaut) ============ */
  /* Ratio 1 = couleur en texte sur bg · Ratio 2 = --c-ink posé dessus       */
  --line-1:       #3ECF6E;  /* Studio       —  9.57:1 ·  9.32:1 */
  --line-2:       #5B9DFF;  /* Services     —  7.13:1 ·  6.94:1 */
  --line-3:       #F6C700;  /* Réalisations — 12.10:1 · 11.78:1 */
  --line-4:       #FF7ACF;  /* Atelier      —  8.26:1 ·  8.04:1 */
  --line-5:       #FF6B5E;  /* Contact      —  6.95:1 ·  6.76:1 */

  /* Texte posé sur un aplat de ligne : toujours l'encre, sans exception. */
  --on-line:      var(--c-ink);

  /* ============ LIGNES — jeu profond, pour toute surface claire ============ */
  --line-1-ink:   #07793A;  /*  4.89:1 sur paper */
  --line-2-ink:   #0B3EA8;  /*  8.21:1 sur paper */
  --line-3-ink:   #F6C700;  /*  1.42:1 → JAMAIS en texte, contour 2px obligatoire */
  --line-4-ink:   #B0248C;  /*  5.35:1 sur paper */
  --line-5-ink:   #CE2018;  /*  4.84:1 sur paper */

  /* ============ ÉTATS ============ */
  --c-success:    var(--line-1);
  --c-error:      var(--line-5);
  --c-info:       var(--line-2);
  --c-focus:      var(--c-text);

  /* ============ TYPOGRAPHIE ============ */
  --font-sans:    "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif;

  --fs-display:   clamp(2.75rem,  1.30rem + 6.20vw, 6.50rem);   /* 44 → 104 */
  --fs-h1:        clamp(2.25rem,  1.55rem + 3.00vw, 4.50rem);   /* 36 → 72  */
  --fs-h2:        clamp(1.75rem,  1.32rem + 1.85vw, 3.00rem);   /* 28 → 48  */
  --fs-h3:        clamp(1.375rem, 1.20rem + 0.75vw, 2.00rem);   /* 22 → 32  */
  --fs-plate:     clamp(1.125rem, 1.02rem + 0.45vw, 1.50rem);   /* 18 → 24  */
  --fs-lead:      clamp(1.125rem, 1.06rem + 0.28vw, 1.375rem);  /* 18 → 22  */
  --fs-body:      clamp(1.0625rem,1.03rem + 0.16vw, 1.125rem);  /* 17 → 18  */
  --fs-small:     0.9375rem;                                    /* 15 fixe  */
  --fs-label:     0.8125rem;                                    /* 13 fixe  */

  --fw-regular:   400;   /* plancher absolu en clair-sur-sombre */
  --fw-medium:    500;
  --fw-semibold:  600;
  --fw-bold:      700;

  --lh-display:   0.92;
  --lh-title:     1.02;
  --lh-plate:     1.10;
  --lh-lead:      1.55;
  --lh-body:      1.65;   /* +0.05 vs fond clair — compensation sombre */

  --ls-display:  -0.035em;
  --ls-h1:       -0.030em;
  --ls-h2:       -0.025em;
  --ls-h3:       -0.020em;
  --ls-body:      0.005em; /* léger positif — compense l'irradiation */
  --ls-label:     0.16em;

  --max-width:    75rem;   /* 1200px — conteneur */
  --max-text:     60ch;    /* longueur de ligne max — plus court sur sombre */

  /* ============ ESPACEMENT (échelle 4/8) ============ */
  --sp-1:   4px;   --sp-2:   8px;   --sp-3:  12px;  --sp-4:  16px;
  --sp-5:  24px;   --sp-6:  32px;   --sp-7:  48px;  --sp-8:  64px;
  --sp-9:  96px;   --sp-10:128px;   --sp-11:160px;

  --gutter:       16px;
  --section-y:    clamp(72px, 10vw, 144px);

  /* ============ SIGNALÉTIQUE ============ */
  --dot-xs:       20px;
  --dot:          32px;
  --dot-tap:      44px;   /* cible tactile minimale */
  --dot-hero:     64px;
  --station:      12px;   /* point de station posé sur un trait */

  --rule-thin:     4px;   --rule-thin-r:  2px;
  --rule:          8px;   --rule-r:       4px;
  --rule-bold:    14px;   --rule-bold-r:  7px;

  --radius-plate: 16px;
  --radius-field:  8px;
  --radius-pill:  999px;
  --radius-sharp:   0;    /* images, cellules de grille */

  --border-structure: 2px;  /* jamais 1px : invisible sur noir */
  --border-field:     1.5px;

  /* ============ MOUVEMENT ============ */
  --dur-fast:     120ms;
  --dur-base:     200ms;
  --dur-slow:     320ms;
  --dur-line:     480ms;

  --ease-out:     cubic-bezier(0.20, 0.80, 0.20, 1);
  --ease-in-out:  cubic-bezier(0.65, 0, 0.35, 1);
  --ease-line:    linear;

  /* ============ Z-INDEX ============ */
  --z-nav:  100;
  --z-menu: 200;
}

@media (min-width: 48rem) {  /* 768px */
  :root { --gutter: 32px; --radius-plate: 20px; }
}

@media (min-width: 64rem) {  /* 1024px */
  :root { --gutter: 48px; }
}

@media (prefers-contrast: more) {
  :root { --c-text: #FFFFFF; --c-text-2: #D6D0C4; --c-rule: #8A8478; }
}

/* Couleur de ligne appliquée à <main class="line-2"> — deux tokens à lire */
.line-1 { --line: var(--line-1); --line-ink: var(--line-1-ink); }
.line-2 { --line: var(--line-2); --line-ink: var(--line-2-ink); }
.line-3 { --line: var(--line-3); --line-ink: var(--line-3-ink); }
.line-4 { --line: var(--line-4); --line-ink: var(--line-4-ink); }
.line-5 { --line: var(--line-5); --line-ink: var(--line-5-ink); }

/* Base obligatoire — rendu du texte clair sur sombre */
body {
  background: var(--c-bg);
  color: var(--c-text);
  font-family: var(--font-sans);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Plaque de lecture — tout texte de plus de 6 lignes vit ici.
   Même matière que le bloc CTA : aplat plein, texte encre. */
.plate--solid,
.plate--line {
  background: var(--line);
  color: var(--on-line);
  border-radius: var(--radius-plate);
  padding: var(--sp-5);
  -webkit-font-smoothing: auto;   /* on annule l'affinage : texte sombre sur clair */
  -moz-osx-font-smoothing: auto;
}
.plate--solid :is(p, li) { max-width: var(--max-text); }

/* Plaque sombre — la bordure n'est pas décorative, elle la rend visible */
.plate {
  background: var(--c-surface);
  color: var(--c-text);
  border: var(--border-structure) solid var(--c-rule);
  border-radius: var(--radius-plate);
  padding: var(--sp-5);
}
```

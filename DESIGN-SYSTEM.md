# NAYRA — Design system (source de vérité)

Positionnement : soins naturels marocains, luxe contemporain. Logo officiel jamais redessiné (`assets/mark.d`, `word.d`, PNG dans `assets/`).

## Jetons (src/head.html, `:root` + dark)
| Jeton | Clair | Sombre | Usage |
|---|---|---|---|
| bg / surface / soft / line | 247 242 231 / blanc / 239 230 210 / 226 216 196 | 23 16 12 / 35 24 19 / 42 30 23 / 58 43 34 | fonds, cartes, filets |
| fg / muted | 42 23 16 / 105 86 75 | 243 235 220 / 196 180 166 | texte (muted ≥ 4,5:1) |
| argile | 184 78 46 | idem | hero, accents, grands titres sur crème |
| btn | 155 63 35 | 168 66 38 | fond des boutons, texte crème dessus (5,6:1 / 5,1:1) |
| argile-deep | 155 63 35 | 214 112 80 | liens et icônes en texte |
| oasis | 6 75 34 | idem | fonds profonds (quiz, coffret) |
| oasis-ink | 6 75 34 | 143 201 152 | vert en **texte** (9,2:1 / 9,8:1) |
| creme, sable, nuit | 240 235 216 / 200 174 148 / 30 20 16 | idem | ivoire, kraft, encre |
Laiton `#B8935A` : décor uniquement (jamais du texte).

## Règles
- Typo : Marcellus (titres), Manrope (texte), Noto Naskh (arabe). Texte ≥ 14 px, courant 17 px.
- Cibles tactiles ≥ 44 px. Rayons : 16 (cartes), 28 (grands blocs), pilule (boutons).
- Mouvement : halo hero, flottement des cercles, inclinaison des cartes, apparition en perspective. Tout est coupé par `prefers-reduced-motion`.
- Texte sur argile < 24 px : blanc, jamais crème (4,2:1).
- Photos : WebP 800/1600 px dans `photos/`, table `IMG` (dimensions) dans `src/app.js`, composant `Photo` (cadrage, chargement différé).
- Un seul `Btn`, un seul `Chip`, un seul `Logo` : réutiliser.

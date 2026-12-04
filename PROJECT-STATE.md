# NAYRA — état du projet

## Fait (branche feat/ui-audit)
- Import du site (commit de base sur chore/import-site).
- Jetons `--btn` et `--oasis-ink` : boutons et textes verts conformes AA en mode sombre (btn 2,8 → 5,1:1).
- Mobile : navigation par liens sous l'en-tête, logo du hero réduit, pastille « 3D » compacte.
- Accessibilité : lien d'évitement, focus piégé et rendu dans la fenêtre produit, panier fermé `inert`, décalage d'ancres sous l'en-tête fixe.
- Tests : flow (20), audit, a11y (5) passent en local.

## À faire
- Brume Rose et Huile Velours : photos de stock, à remplacer par de vraies photos.
- Hero : texte alternatif des cercles, coffret 3D (`Viewer3D still`) à charger à l'approche de l'écran.
- Gel nettoyant : prix, mode d'emploi et actifs sont des exemples à confirmer.
- Tester sur navigateurs réels (les tests locaux émulent les CDN).

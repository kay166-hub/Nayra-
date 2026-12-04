# NAYRA — règles du projet
- Site statique : React 18 + Tailwind + Three.js par CDN. Sources dans `src/`, `python3 build.py` génère `index.html`. Ne pas éditer `index.html` à la main.
- Lire `DESIGN-SYSTEM.md` avant tout changement visuel ; réutiliser les jetons et composants (`Btn`, `Chip`, `Photo`, `Logo`).
- Ne jamais redessiner le logo. Contraste AA obligatoire, mode sombre inclus.
- Avant de conclure : `python3 build.py`, puis `NAYRA_URL=... node tests/flow.js`, `tests/audit.js`, `tests/a11y.js` (Playwright).
- Branches de travail uniquement. Ne pas pousser sans accord, jamais de force-push.
- Mettre à jour `PROJECT-STATE.md` en fin de session.

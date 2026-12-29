# TASSHIL — Logiciels métiers simples pour les professionnels algériens

Site vitrine officiel de **TASSHIL**, une suite de logiciels métiers simples et intelligents adaptés aux réalités des professionnels algériens, incluant **Dentilo** (gestion pour cabinets dentaires).

## Structure du projet

- `index.html` — Page d'entrée / redirection
- `fr/index.html` — Version française (`/fr`)
- `ar/index.html` — Version arabe (`/ar`)
- `assets/site.css` & `assets/site.js` — Feuilles de style et scripts
- `img/` — Icônes, illustrations et aperçus (`dentilo.svg`, `dentilo/dash-fr.html`, `dentilo/dash-ar.html`)
- `robots.txt` — Configuration d'indexation

## Démarrage en local

```bash
python -m http.server 3000
```

Ouvrir ensuite [http://localhost:3000/fr/](http://localhost:3000/fr/) (ou `/ar/` pour la version arabe).

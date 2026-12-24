# Portfolio

Le code de mon site : **https://sonialarab0412.github.io**

Il est fait en HTML, CSS et JavaScript, sans framework. Deux démonstrations tournent directement dans la page :

- un réseau de neurones lit le chiffre qu'on dessine ([projet](https://github.com/sonialarab0412/reseau-de-neurones-numpy)) ;
- un moteur de recherche retrouve le bon passage dans des fiches de cours ([projet](https://github.com/sonialarab0412/assistant-de-cours)).

## Modifier le site

Tous les textes sont dans `source/page.html`, sous la forme `[[français||anglais]]`. Ensuite :

```bash
python source/generer.py       # refait index.html et en/index.html
python -m http.server          # pour voir le résultat sur http://localhost:8000
```

| Dossier | Contenu |
| --- | --- |
| `source/` | la page et le script qui fabrique les deux versions |
| `js/` | les deux démonstrations |
| `images/`, `fonts/` | images et polices (Inter et IBM Plex Mono, licence OFL) |

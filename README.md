# site-de-vente-autohamza
## Gérer le site

Ouvert sur claude.ai par son propriétaire, le site affiche « Gérer mon site » : photos, textes, prix, voitures vendues, ajout et suppression.
Ses changements sont écrits dans l'`index.html` **de l'artifact**, entre `/*DONNEES*/` et `/*FIN*/`, et remplacent `vehicules.js` et `textes.js`. Ils ne reviennent pas dans ce dépôt.

- `gabarit.txt` est la copie exacte d'`index.html`, utilisée à chaque enregistrement. Après une modification d'`index.html` : `cp index.html gabarit.txt`.
- Avant de renvoyer `index.html` vers l'artifact, reprendre les données en ligne entre les deux repères, sinon les changements du propriétaire sont perdus.

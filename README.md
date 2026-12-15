# Page d'accueil – Mairie de Baillif (projet d'étude)

Démo en ligne : [URL à ajouter après la mise en ligne]
Dépôt Git : [URL à ajouter]

> Projet d'étude non officiel – réinterprétation pédagogique. Aucun logo, aucune photo ni aucun code du site d'origine n'est utilisé.

## Contexte

Je cherche une alternance en communication et j'ai choisi la Mairie de Baillif (Guadeloupe). J'ai réinterprété l'en-tête de son site (menu et bandeau d'accueil) pour montrer ce que je pourrais apporter : un accès rapide aux démarches, une navigation utilisable sur mobile et au clavier, et un bandeau clair avec appels à l'action.

## Constat sur le site d'origine

3 défauts relevés (avec tes captures) :
1. [Défaut 1 : accessibilité]
2. [Défaut 2 : mobile]
3. [Défaut 3 : performance ou lisibilité]

## Ce que j'ai fait

- Intégration mobile first (Flexbox, Grid, variables CSS), en HTML, CSS et JS natifs, sans framework.
- Menu (ordre de ma maquette : Ma ville, Démarches, Vivre ma ville, Actualités, recherche, Accueil) : bouton burger (`aria-expanded`, `aria-controls`), sous-menu « Démarches » en disclosure, fermeture avec Échap, retour du focus, fermeture au clic extérieur.
- Amélioration progressive : sans JavaScript, le menu principal reste visible (le sous-menu nécessite JavaScript).
- Bandeau : bande photo (dégradé de secours si `img/bandeau.jpg` est absent) et titre en police script sur fond gris, d'après ma maquette Figma. Le nom de la commune est écrit en texte, sans logo officiel.
- Contenu réel de la mairie : accès rapides, actualités, évènements, conseil municipal, coordonnées et horaires dans le pied de page, rubriques du sous-menu « Démarches ». Textes reformulés, liens vers le site officiel.
- Accessibilité : lien d'évitement, focus visible, cibles de 44 px minimum, contrastes AA, `aria-current`, `prefers-reduced-motion`.

## Détails d'interface

Dans `css/ux.css` et `js/ux.js` (ajoutés à `style.css` et `main.js`, sans les modifier) :

1. Les boutons se contractent au clic.
2. Les cartes du conseil municipal se déplient sur place.
3. Les icônes des accès rapides apparaissent avec un fondu et un léger flou.
4. La liste des actualités se fait glisser sur mobile, avec un rebond en bout de liste.
5. Le bandeau s'ouvre avec un masque au chargement.
6. « Faire une démarche » ouvre une fenêtre sur fond flouté.
7. « Démarches en ligne » est mise en avant, avec un bouton flottant sur mobile.
8. La fenêtre propose 4 démarches, la recherche 4 résultats au maximum.
9. Transitions de 120 à 380 ms, recherche instantanée.

## Sources du contenu

Site officiel https://ville-baillif.fr/ (consulté le 1er décembre 2026), complété par BANATIC (adresse, téléphone, courriel). Les horaires varient selon les annuaires : à revérifier sur le site officiel avant la mise en ligne. Les dates des évènements (fête patronale, fête de l'école) ne sont pas indiquées faute d'information fiable.

## Avant / après

| | Avant (site d'origine) | Après (ma version) |
|---|---|---|
| Lighthouse Accessibilité | [score] | [score] |
| Lighthouse Performance (mobile) | [score] | [score] |
| Erreurs WAVE | [nombre] | [nombre] |

Captures : à ajouter dans `img/`.

## Ce que je proposerais à la Mairie de Baillif

Un en-tête qui met en avant les démarches les plus demandées (état civil, urbanisme), un menu utilisable au clavier et sur téléphone, et un bandeau léger à charger. L'objectif est que chaque habitant trouve l'information en quelques secondes, quel que soit son appareil. Je pourrais ensuite décliner ce composant en grille d'actualités et en FAQ des démarches.

## Compétences mobilisées

HTML sémantique, CSS responsive, JavaScript DOM, accessibilité (RGAA), Git.

## Pistes d'amélioration

- Ajouter une grille d'actualités avec filtres.
- Ajouter une recherche dans les démarches.
- Tester avec un lecteur d'écran (NVDA ou VoiceOver).

## Structure

```
index.html
css/style.css
css/ux.css
js/main.js
js/ux.js
img/
README.md
```

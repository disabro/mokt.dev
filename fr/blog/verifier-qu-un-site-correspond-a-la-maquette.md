# Comment vérifier qu'un site correspond à la maquette quand l'agent IA dit « c'est fait »

2027-01-02 · https://mokt.dev/fr/blog/verifier-qu-un-site-correspond-a-la-maquette/

Ne demandez pas à l'agent si la page correspond à la maquette. Donnez-lui la maquette en image, donnez-lui la page et demandez une liste de différences chiffrées. Ensuite, c'est vous qui décidez quoi corriger et quoi garder.

## Pourquoi « c'est fait » ne suffit pas

Un agent qui a écrit la page se laisse facilement convaincre qu'elle est bonne. Il regarde une capture d'écran, voit les mêmes blocs dans le même ordre et dit que c'est fait. Une taille de police décalée de 2 px, un gris légèrement différent ou un en-tête descendu sont difficiles à voir ainsi. Vous les trouvez plus tard, à l'œil, un par un.

Une comparaison fonctionne autrement. Elle place les deux images côte à côte, parcourt toute la page et nomme chaque endroit qui diffère.

## Une vraie vérification de notre page

Nous avons [modifié un tableau sur notre page de mesures](https://mokt.dev/fr/blog/modifier-le-design-d-un-site-sans-figma/) après avoir essayé le changement dans le navigateur. Nous avions donc une image de la page avec le changement retenu, et la page mise en ligne. Nous avons demandé à l'agent de les comparer :

> Compare cette image avec mokt.dev/benchmark en 390 px de large. Liste les différences, les plus importantes d'abord.

Sur téléphone, cette page mesure 8586 px de haut. Mokt l'a parcourue en entier et a trouvé trois vraies différences :

- **L'en-tête du tableau est descendu de 24 px.** Dans le code, il est aligné en bas ; sur l'image, il était en haut.
- **Le petit texte gris est devenu plus foncé :** `#646462` est devenu `#5e5d59`. Nous avons pris le gris du site au lieu d'un noir transparent.
- **La note sous le tableau avait changé.** Elle disait que l'intervalle était entre parenthèses, et il n'y a plus de parenthèses.

Il a aussi signalé quelques puces de liste dont le bord était dessiné un peu différemment. Ce n'est pas une différence de design.

![L'en-tête du tableau sur l'image retenue, à gauche, et sur le site, à droite](/img/design-check-header.webp)

Cette fois, aucune des trois n'était une erreur, et nous les avons gardées. Mais personne n'avait signalé les deux premières. Nous les avons apprises par la liste, et non par un visiteur.

## Comment faire avec votre page

1. **Exportez la maquette en PNG.** Depuis Figma ou un autre outil, la page entière, à la largeur à vérifier, par exemple 390 ou 1440.
2. **Donnez à l'agent l'image et l'adresse de la page.** Une adresse locale comme `http://localhost:3000` convient aussi.
3. **Demandez des différences, pas un avis.** Une demande prête à copier se trouve plus bas.
4. **Parcourez la liste vous-même.** Certaines différences sont des erreurs, d'autres des décisions. Dites à l'agent lesquelles.
5. **Demandez de corriger les erreurs et de comparer à nouveau.** Commencez par le haut : un bloc manquant décale tout ce qui suit.

La demande pour l'étape 3 :

> Compare design.png avec http://localhost:3000 en 1440 px de large. Liste les différences, avec les valeurs. Ne corrige rien pour l'instant.

## Ce qu'une image ne montre pas

Une image montre une largeur et un état. Elle ne dit rien du survol, des menus ouverts, des messages d'erreur ou des autres tailles d'écran. Vérifiez-les à part : demandez à l'agent d'ouvrir chaque état et d'en prendre une image.

Les tailles et les couleurs sont aussi mesurées à partir des pixels de l'image. Si l'original est une page en ligne, comparez directement les deux pages. L'agent lit alors la police, la taille et la couleur exactes des deux côtés.

## FAQ

### Un agent IA peut-il comparer un site avec une maquette Figma ?

Oui. Exportez la maquette de Figma en PNG et donnez-la à un agent équipé d'un outil qui compare des images et des pages, comme Mokt. L'agent renvoie la liste des endroits qui diffèrent, avec les tailles, les positions et les couleurs.

### La page doit-elle correspondre exactement à la maquette ?

Non. La liste des différences sert à prendre des décisions. Le vrai texte est plus long que dans la maquette, et certains changements sont voulus. L'important est de les connaître.

### Peut-on vérifier une page qui n'est pas encore publiée ?

Oui. Mokt fonctionne sur votre ordinateur et ouvre donc les adresses locales comme localhost.

### Pourquoi ne pas simplement regarder deux captures d'écran ?

Pour un petit bloc, cela suffit souvent. Sur une longue page, les petits décalages et les couleurs proches passent facilement inaperçus, pour une personne comme pour un modèle d'IA.

## Source

La vérification a été faite sur mokt.dev/benchmark le 2 janvier 2027, avec Mokt MCP 1.1.5, en 390 px de large. Mokt est notre propre outil.

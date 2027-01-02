# Comment modifier le design d'un site existant sans tout redessiner dans Figma

2027-01-02 · https://mokt.dev/fr/blog/modifier-le-design-d-un-site-sans-figma/

Si la page existe déjà, inutile de la redessiner pour la modifier. Ouvrez-la dans le navigateur, montrez l'élément à votre agent IA et demandez le changement. L'agent l'essaie directement sur la page et vous montre une image. Quand le résultat vous plaît, il reporte le changement dans votre code.

## Pourquoi redessiner une page qui existe déjà

Le chemin habituel pour modifier une carte sur un site en ligne est long. On recrée la carte dans un outil de design, ou on cherche un vieux fichier qui ne correspond plus au site. On la modifie là. Ensuite, quelqu'un reporte tout à la main dans le code et vérifie que rien ne s'est perdu.

Le navigateur contient déjà tout ce qui compose cette carte : la vraie police, le vrai texte, la vraie largeur sur téléphone. Pour un petit changement, il est plus simple de partir de la page que d'une copie.

## Un exemple réel, sur ce site

Notre [page de mesures](https://mokt.dev/benchmark/) contient un tableau avec des durées. Sur téléphone, il était difficile à lire : « 4 min 38 s (2 min 45 s to 8 min 14 s) » se coupait sur six lignes au maximum, et cela se répétait d'une rangée à l'autre.

Sur une maquette, on passe facilement à côté, parce qu'on dessine une seule ligne bien propre. Sur la vraie page, avec de vrais chiffres et une vraie largeur de téléphone, cela saute aux yeux.

La demande à l'agent peut être aussi courte que ceci :

> Ouvre mokt.dev/benchmark en largeur téléphone. Les durées du tableau se coupent sur trop de lignes. Mets l'intervalle sur sa propre ligne, sous la durée, en plus petit et plus clair. Montre-moi avant et après.

L'agent a ouvert la page avec Mokt, essayé le changement et pris les deux images :

![Le même tableau sur téléphone avant et après le changement](/img/table-before-after.webp)

Le tableau est devenu 2,5 fois plus court : 683 px au lieu de 1675 px. Jusque-là, rien n'avait changé sur le site : ce n'était qu'un essai dans le navigateur de l'agent. Le même changement est ensuite passé dans le code, et le tableau du site ressemble maintenant à l'image de droite.

## Comment faire sur votre site

1. **Connectez Mokt à votre agent.** Claude Code, Codex, Cursor et d'autres conviennent. L'installation est décrite sur la [page principale](https://mokt.dev/).
2. **Montrez l'élément.** Dans l'[extension Chrome](https://mokt.dev/extension/), cliquez sur **Envoyer à l'IA** (Share with AI), choisissez l'élément et collez le résultat dans votre agent. Ou nommez simplement la page et l'élément.
3. **Demandez le changement.** Dites ce qui vous gêne, comme à un collègue : « c'est difficile à lire sur téléphone », « fais une version sombre », « on ne voit pas le bouton ».
4. **Regardez et corrigez.** Demandez avant et après, et aussi en largeur téléphone. Changer d'avis ici ne coûte rien.
5. **Passez au code.** Demandez à l'agent de faire le même changement dans votre projet, puis de comparer le résultat avec la version qui vous a plu.

## Ce qu'il faut pour la dernière étape

Un changement dans le navigateur dure jusqu'au rechargement de la page. Pour le garder, l'agent a besoin du code source du site. Si le projet est sur votre ordinateur, il peut le faire tout de suite. Sinon, donnez les images avant et après et les nouveaux styles à la personne qui a le code.

## Comment un product designer peut passer directement au code en équipe

Des designers demandent comment organiser cela en équipe : concevoir avec l'IA directement dans le code, en contournant Figma ou avec lui. Écrire le code est souvent la partie facile. Le plus délicat est de ne pas prendre les développeurs par surprise. Un ordre qui convient à tout le monde :

1. **Commencez par des changements sur des pages existantes.** Des espacements, des états, une carte qui se casse sur téléphone. C'est petit et facile à vérifier.
2. **Mettez-vous d'accord sur la vraie page.** Le designer y essaie le changement et montre avant et après.
3. **Donnez quelque chose qu'un développeur peut relire.** Des images avec les styles exacts, ou une pull request comme les autres.
4. **Utilisez les composants que l'équipe possède déjà.** Demandez à l'agent de [trouver le même composant dans votre code](https://mokt.dev/blog/find-the-same-component-in-your-code/) (article en anglais) avant d'en écrire un nouveau.
5. **Laissez la décision aux développeurs.** Ce qui entre dans le produit reste leur choix.

Figma garde le travail qu'il fait bien. L'un n'exclut pas l'autre.

## Quand un outil de design reste préférable

- Vous commencez quelque chose de nouveau et la page n'existe pas encore.
- Vous voulez mettre dix directions différentes côte à côte.
- Votre équipe y discute et y valide le design.

Pour modifier une page qui fonctionne déjà, partez de la page.

## FAQ

### Peut-on modifier le design d'un site sans Figma ?

Oui, si la page existe déjà. Un agent IA équipé d'un outil de navigateur comme Mokt essaie le changement sur la vraie page et vous montre avant et après. Pour le garder, l'agent a besoin d'accéder au code du site.

### Un product designer peut-il se passer de Figma et concevoir dans le code avec l'IA ?

Pour modifier des pages existantes, oui. Le designer essaie le changement sur la vraie page avec l'agent, puis donne aux développeurs une pull request ou des images avec les styles exacts. Pour de nouveaux écrans ou pour comparer beaucoup de pistes, un outil de design reste pratique.

### Faut-il connaître le CSS ?

Non. Vous dites ce qui vous gêne et vous regardez le résultat. L'agent écrit les styles.

### Mes visiteurs voient-ils les changements pendant mes essais ?

Non. L'essai a lieu uniquement dans le navigateur de votre ordinateur. Les visiteurs voient le changement une fois qu'il est dans le code et que le site est publié.

### Puis-je essayer un changement sur un site qui n'est pas le mien ?

Dans votre propre navigateur, oui, par exemple pour étudier comment une page est construite. Cela ne change rien sur ce site. Ne publiez pas le design de quelqu'un d'autre comme le vôtre.

## Source

L'exemple a été réalisé sur mokt.dev/benchmark le 2 janvier 2027, avec Mokt MCP 1.1.5, en 390 px de large. Mokt est notre propre outil.

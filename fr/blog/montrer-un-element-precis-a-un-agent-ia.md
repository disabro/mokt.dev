# Comment montrer à votre agent IA l'élément exact d'une page au lieu de le décrire

2027-01-02 · https://mokt.dev/fr/blog/montrer-un-element-precis-a-un-agent-ia/

Cliquez sur l'élément dans votre navigateur et collez son repère dans le chat. L'agent reçoit l'adresse de la page et l'endroit exact de l'élément ; il vous reste à écrire ce qu'il faut changer. Dans l'extension Mokt pour Chrome, c'est le bouton **Envoyer à l'IA** (Share with AI).

## Pourquoi un élément est difficile à décrire

Regardez la partie installation de [notre propre site](https://mokt.dev/#start). Elle contient deux commandes, chacune avec un bouton « Copy ». Le code de la page compte six boutons de ce type, car chaque agent a son propre onglet de commandes.

Essayez maintenant de demander un changement sur l'un d'eux : « le bouton Copy, le deuxième, non, dans l'onglet Claude, sous le texte ». Vous savez exactement duquel il s'agit. L'agent doit deviner.

Une capture d'écran n'aide qu'en partie. Elle montre l'aspect du bouton, mais pas sa place dans la page.

## À quoi ressemble un repère

Ici, le deuxième bouton est sélectionné dans le navigateur :

![Le deuxième bouton Copy est sélectionné sur la page](/img/share-with-ai-pick.webp)

Et voici ce qui arrive dans le presse-papiers :

```
Mokt pointer · https://mokt.dev/ · "Mokt — See it. Mokt it." · tab 1161392449
1. button "Copy" · 67×36 · div.end-pane:nth-of-type(2) > details.end-more > div.cmd:nth-of-type(2) > button.btn.cp
```

La première ligne est la page. La deuxième est l'élément : ce que c'est, ce qui est écrit dessus, sa taille et sa place exacte. Rien d'autre n'est copié, ni le code de la page, ni une capture d'écran.

Ensuite, vous écrivez la demande avec vos mots :

> Après un clic, ce bouton doit afficher une coche pendant deux secondes.

## Comment faire

1. **Installez l'[extension Mokt pour Chrome](https://mokt.dev/extension/)** et connectez-la à votre agent. L'extension montre les étapes.
2. **Ouvrez la page**, celle de votre site ou une adresse locale.
3. **Cliquez sur « Envoyer à l'IA », puis sur l'élément.** Si le cadre est sur le mauvais calque, les flèches permettent de monter ou de descendre d'un niveau.
4. **Besoin de plusieurs éléments ?** Maintenez Maj et cliquez sur chacun. Ils reçoivent un numéro, et vous pouvez écrire « fais le 1 comme le 2 ».
5. **Collez dans le chat et ajoutez votre demande.**

Si votre projet tourne en mode développement, le repère peut aussi contenir le nom du composant et son fichier. L'agent va alors directement au bon endroit dans le code.

## Quand les mots suffisent

Si la page a un seul grand titre et que vous le voulez plus court, dites-le simplement. Montrer l'élément aide quand plusieurs se ressemblent, quand la chose n'a pas de nom ou quand il faudrait une phrase entière pour expliquer où elle se trouve.

Sur les pages avec de longues rangées de cartes identiques, comme une grille de vidéos, le repère peut correspondre à plusieurs cartes à la fois. Ajoutez alors le titre de la carte avec des mots.

## FAQ

### Comment indiquer à Claude Code de quel élément je parle ?

Sélectionnez-le dans le navigateur avec un outil qui copie un repère, comme « Envoyer à l'IA » dans l'extension Mokt, et collez-le dans le chat. Il contient l'adresse de la page et la place exacte de l'élément.

### Une capture d'écran ne suffit-elle pas ?

Une capture montre l'aspect de l'élément. Elle ne dit pas où il se trouve dans la page ni dans le code. Le repère le dit, en quelques lignes de texte.

### L'extension envoie-t-elle ma page quelque part ?

Non. Le repère va dans votre presse-papiers, et vous décidez où le coller.

### Est-ce que cela fonctionne avec Codex et d'autres agents ?

Oui. Le repère est du texte simple, à coller dans n'importe quel chat. Pour ouvrir la page et regarder l'élément, l'agent a besoin de Mokt.

## Source

L'exemple a été réalisé sur mokt.dev le 2 janvier 2027, avec l'extension Mokt pour Chrome. Mokt est notre propre outil.

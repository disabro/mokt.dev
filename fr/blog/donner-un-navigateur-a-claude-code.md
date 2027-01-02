# Comment donner un navigateur à Claude Code (et à Codex, Gemini CLI et Antigravity)

2027-01-02 · https://mokt.dev/fr/blog/donner-un-navigateur-a-claude-code/

Il y a deux moyens, et ils ne font pas le même travail. Avec l'extension Claude in Chrome d'Anthropic, Claude Code se connecte à votre Chrome : c'est pratique pour tester une application web, remplir des formulaires et lire la console. Pour le design, par exemple copier une page avec son vrai CSS, extraire un bloc en fichier ou comparer votre page avec l'original, ajoutez Mokt. Mokt fonctionne aussi dans Codex, Gemini CLI et Antigravity. Il tourne sur votre ordinateur, sans compte ni cloud.

## Lequel vous faut-il

| Vous voulez | Utilisez |
|---|---|
| Parcourir votre application, remplir des formulaires, lire les erreurs de la console | Claude in Chrome : commencez par `claude --chrome` ([documentation](https://code.claude.com/docs/en/chrome), en anglais) |
| Enregistrer une page ou un bloc avec son CSS, ses polices et ses images | Mokt |
| Voir ce qui diffère encore entre votre page et la maquette | Mokt |
| Retrouver le composant que vous avez déjà dans votre code | Mokt |
| Utiliser le même outil dans Codex, Gemini CLI ou Antigravity | Mokt |

Vous pouvez avoir les deux. La suite de cette page parle de Mokt.

## L'installer avec une seule demande

Collez ceci dans Claude Code :

```
Install the Mokt plugin from its GitHub repository disabro/mokt: run `claude plugin marketplace add disabro/mokt` and `claude plugin install mokt@mokt`. Then tell me in one sentence what Mokt lets me do, and to restart Claude Code and say “Set up Mokt”: it checks everything and shows me a first result.
```

Redémarrez Claude Code et écrivez « Set up Mokt ». Il vérifie que Node.js 22 ou plus récent et Google Chrome sont installés, puis prend une première image. Le même plugin fonctionne dans Codex, Gemini CLI et Antigravity ; les demandes d'installation sont sur [mokt.dev](https://mokt.dev/#install).

## Ce que Claude Code sait faire avec Mokt

- **Voir une page.** `shot` prend une image de toute la page, d'un bloc ou de la fenêtre, à n'importe quelle largeur : 375 px pour le téléphone, 1440 px pour l'ordinateur.
- **Comprendre une page à peu de frais.** `outline` renvoie un plan de la page en 1 000 à 3 000 tokens : structure, éléments répétés, ce qui ouvre quoi. L'agent lit cela au lieu de mégaoctets de HTML.
- **Cliquer, survoler et taper.** `act` exécute les étapes et dit ce qui a changé : un menu ouvert, un texte modifié, une nouvelle adresse.
- **Trouver les états cachés.** `probe` survole tout ce qui réagit à la souris et liste les infobulles, les fenêtres et les boutons cachés.
- **Copier une page ou un bloc.** `page` enregistre la page entière dans un fichier HTML ; `extract` renvoie un bloc avec le seul CSS qu'il utilise.
- **Vérifier son travail.** `compare` mesure la page en ligne et votre version locale et liste les différences.

## Quoi lui demander

- « Prends des images de mon site en 375 et 1440 px. »
- « Ouvre le menu de cette page et montre-moi ce qu'il contient. »
- « Qu'est-ce qui change au survol de cette carte ? »
- « Copie cette section de tarifs dans mon projet. »
- « Ma version locale correspond-elle à la page en ligne ? »

## Est-ce sûr

Par défaut, Mokt travaille dans une fenêtre Chrome séparée, avec son propre profil, et ne touche ni à vos onglets ni à vos comptes. Si l'agent doit travailler là où vous êtes déjà connecté, installez l'[extension Mokt](https://mokt.dev/extension/) et reliez-la avec une clé ; sans cela, votre Chrome reste hors de portée. Mokt n'a pas de serveur et n'envoie rien ; les résultats sont dans `~/Downloads/mokt`. Il ne demande pas de mots de passe et ne contourne ni les accès payants ni les protections contre les robots.

## FAQ

### Claude Code peut-il naviguer sur le web ?

Oui. Il peut lire une page sous forme de texte et, avec l'extension Claude in Chrome, cliquer et taper dans votre Chrome. Mokt ajoute la partie design : des copies avec le vrai CSS, des blocs en fichiers et une comparaison avec l'original.

### Claude Code peut-il travailler sur un site où je suis connecté ?

Oui, de deux façons. Claude in Chrome utilise les connexions de votre navigateur, et Mokt aussi, une fois l'extension Mokt reliée. Sans l'extension, Mokt utilise son propre Chrome, sans connexion.

### Comment demander à Claude Code une capture d'écran d'un site ?

Installez le plugin Mokt et demandez : « prends une image de <adresse> en 1440 px ». Mokt ouvre la page dans sa propre fenêtre Chrome et renvoie un PNG.

### Mokt a-t-il besoin de Chrome ?

Oui. Il utilise Google Chrome sur votre ordinateur et demande Node.js 22 ou plus récent. Il fonctionne sur macOS, Windows et Linux.

### Est-ce que cela marche aussi dans Codex et Gemini CLI ?

Oui. Le même plugin s'installe dans Claude Code, Codex, Gemini CLI et Antigravity ; chacun a sa ligne d'installation sur mokt.dev.

## Source

Les noms et le fonctionnement des outils viennent de la [documentation de Mokt](https://mokt.dev/docs/) (en anglais). Claude in Chrome est décrit d'après la [documentation de Claude Code](https://code.claude.com/docs/en/chrome), lue le 21 décembre 2026. Mokt est notre propre outil.

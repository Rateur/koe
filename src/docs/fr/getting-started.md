---
title: Bien démarrer
description: Installer Koe là où tu utilises Claude, dicter une première note, puis mettre Koe à jour ou le supprimer.
---
Koe est un skill gratuit pour Claude : des consignes écrites que Claude suit quand tu l’appelles. Il est open source, sous licence MIT. Va à la partie qui correspond à l’endroit où tu utilises Claude.

## Appli Claude

1. Dans Claude, ouvre **Personnaliser › Plugins**, ou directement **Plugins** si ta barre latérale l’affiche.
2. Clique sur **Ajouter**, puis **Ajouter une place de marché**.
3. Choisis **Ajouter à partir d’un référentiel** et saisis `Rateur/koe`, l’adresse du projet sur GitHub.
4. Dans **Découvrir**, sélectionne Koe et clique sur **Ajouter**.

Koe est enregistré sur ton compte Claude. Il te suit dans les applis de bureau et de téléphone, et dans Claude Code si tu t’y connectes avec le même compte (version 2.1.273 ou plus récente). Avec un forfait Team ou Enterprise, un propriétaire de l’organisation peut limiter ce que les membres ajoutent.

> [!NOTE]
> Installe Koe depuis un ordinateur. Je n’ai pas vérifié l’installation depuis l’appli de téléphone, mais une fois Koe sur ton compte, il y marche aussi.

## Appli Claude, avec koe.zip

Anthropic dit que les plugins marchent avec [tous les forfaits](https://support.claude.com/fr/articles/13837440-utiliser-les-plugins-dans-claude). Si ton compte ne te laisse quand même pas ajouter de place de marché, installe le skill seul :

1. Télécharge [koe.zip](https://github.com/Rateur/koe/releases/latest/download/koe.zip) et ne le décompresse pas.
2. Dans **Paramètres › Capacités**, active l’exécution de code. L’interface plus récente l’appelle **Créer et modifier des fichiers**.
3. Ouvre **Plugins**, clique sur **Ajouter**, puis **Télécharger un plugin**. Si ta barre latérale montre **Personnaliser** : **Personnaliser › Compétences**, **+**, **Créer une compétence**, puis **Télécharger une compétence**.
4. Choisis koe.zip.

Claude demande l’exécution de code pour tous les skills. Koe, lui, ne lance aucun script.

## Claude Code

```
/plugin install koe --marketplace Rateur/koe
```

Claude Code peut te demander de confirmer, puis où l’installer. **Install for you** te donne Koe dans tous tes projets.

Avant la version 2.1.275, il faut deux commandes. D’abord la place de marché :

```
/plugin marketplace add Rateur/koe
```

Puis le plugin :

```
/plugin install koe@koe
```

## Autres agents

Pour Codex, Cursor, Gemini CLI et les autres agents qui lisent les skills, avec Node.js 22.20 ou plus récent sur ton ordinateur :

```
npx skills add Rateur/koe
```

Par défaut, Koe s’installe dans le projet en cours. Ajoute `-g` pour l’avoir partout.

## Sans rien installer

Dicte dans [la zone du site](https://koe.rateur.fr/?lang=fr#essayer). **Ouvrir dans Claude** lance une conversation avec les consignes de Koe et ta note, et **Copier pour une autre IA** te donne le même texte à coller où tu veux. [Le conseil](../council/), lui, demande que Koe soit installé.

## Ta première note

Ouvre une nouvelle conversation, lance la [dictée](../dictation/) et demande quelque chose dont tu as vraiment besoin. Par exemple :

> koe, faut que j’écrive à mon proprio, la chaudière fait du bruit depuis lundi, euh non pardon, depuis dimanche, et je veux que quelqu’un passe avant vendredi parce que mes parents dorment à la maison ce week-end

Koe commence parfois par une question ou deux. Puis tu reçois un prompt qui dit dimanche, et qui donne la venue de tes parents comme raison du vendredi. Koe finit en te demandant s’il le lance ici ou si tu le copies. [Utiliser Koe](../using/) explique la suite.

Si Claude écrit directement la lettre, c’est sans doute qu’il n’a pas reconnu le mot « koe ». Dis « transforme ça en prompt », ou va voir le [dépannage](../troubleshooting/).

## Mettre à jour

- **Appli Claude, plugin** : dans tes plugins, sur la place de marché de Koe, lance la recherche de mises à jour pour avoir la dernière version. Si tu actives la synchronisation automatique, les nouvelles versions arrivent sans toi.
- **Appli Claude, koe.zip** : il ne se met pas à jour seul. Supprime la compétence, télécharge à nouveau [koe.zip](https://github.com/Rateur/koe/releases/latest/download/koe.zip) et importe-le.
- **Claude Code**, si c’est là que tu as installé Koe : lance `claude plugin update koe@koe` dans ton terminal, puis redémarre Claude Code. Pour ne plus y penser, active la mise à jour automatique dans **/plugin › Marketplaces**.
- **Autres agents** : `npx skills update koe`.

Le [journal des versions](https://github.com/Rateur/koe/blob/main/CHANGELOG.md), en anglais, dit ce que change chaque version. Pour être prévenu des nouvelles, suis le dépôt sur GitHub avec **Custom › Releases**.

## Supprimer

Pour désinstaller Koe :

- **Appli Claude, plugin** : ouvre Koe dans tes plugins, puis son menu, et supprime-le.
- **Appli Claude, koe.zip** : ouvre Koe dans tes plugins ou tes compétences, désactive-le, clique sur **…**, puis **Supprimer**.
- **Claude Code**, si c’est là que tu as installé Koe : `claude plugin uninstall koe@koe` dans ton terminal.
- **Autres agents** : `npx skills remove koe`, avec `-g` si tu l’as installé partout.

---
title: Contribuer
description: Envoyer une note que Koe a ratée, reformuler le skill, corriger une page ou toucher au code. Le plus souvent, pas besoin de programmer.
---
Koe a un seul mainteneur, et l’aide est la bienvenue. Voici la version courte. Les règles complètes sont dans le [guide de contribution](https://github.com/Rateur/koe/blob/main/.github/CONTRIBUTING.md) du dépôt, en anglais.

## Envoyer une note que Koe a ratée

C’est ce que tu peux envoyer de plus utile. Les notes qui servent à tester Koe ont été écrites pour le test, alors que la tienne est vraie. [Le formulaire](https://github.com/Rateur/koe/issues/new?template=note.yml) est en anglais, mais tu peux y répondre en français. Il demande :

- ta note vocale, telle que la dictée l’a écrite
- le prompt que Koe a écrit
- ce que tu attendais
- l’appli que tu as utilisée

> [!WARNING]
> Les issues sont publiques. Change les noms, les entreprises et les adresses avant d’envoyer, dans la note et dans le prompt.

Il te faut un compte GitHub, qui est gratuit. Si tu n’en as pas, envoie la note à [contact@rateur.fr](mailto:contact@rateur.fr).

## Reformuler le skill

Ce que Koe fait d’une note est écrit dans un seul fichier texte, en anglais courant : [SKILL.md](https://github.com/Rateur/koe/blob/dev/plugins/koe/skills/koe/SKILL.md). Pour changer une phrase, ouvre-le sur GitHub et clique sur le crayon : GitHub crée ta copie, puis t’aide à proposer ton changement dans une pull request.

Une nouvelle phrase peut réparer une note et en abîmer une autre, alors montre ce que fait la tienne. Prends au moins deux notes, celle pour laquelle tu fais le changement et une que Koe réussissait déjà, et colle le prompt que Koe écrit pour chacune, avant et après. Prends une nouvelle conversation à chaque fois. Pour essayer ta version sans rien installer, désactive Koe si tu l’as déjà, ouvre une nouvelle conversation, et colle tout le texte de ton SKILL.md, puis ta note. Si tu n’as pas de note sous la main, sers-toi de [celles du test](https://github.com/Rateur/koe/blob/main/evals/voice-notes.json).

## Corriger ces pages

Chaque page de cette doc a un lien en bas pour la modifier sur GitHub. Derrière, il y a un fichier Markdown dans `src/docs/`, un par page et par langue. Si tu n’écris qu’une des deux langues, dis-le dans la pull request et j’ajouterai l’autre.

## Avant de commencer

- Les fautes de frappe, les liens cassés, les phrases pas claires, les petites corrections de bugs et une phrase du skill reformulée peuvent partir directement en pull request.
- Tout ce qui est plus gros demande d’abord une issue, et mon accord.
- Pour prendre une issue, dis-le en commentaire. Une personne par issue.
- Un seul changement par pull request.

## Choisir `dev`

Les changements arrivent d’abord sur la branche `dev`, et `main` est ce que les gens installent. GitHub propose souvent `main` : avant de créer la pull request, vérifie que sa base est `dev`. Si tu oublies, une vérification nommée **Target branch** échoue. Clique sur **Edit title**, à côté du titre, et choisis `dev` : l’échec disparaît à ton prochain push.

Le titre est un [Conventional Commit](https://www.conventionalcommits.org), en anglais, comme `fix: keep the reason next to its requirement`.

## L’installer sur ton ordinateur

Il te faut [Node.js](https://nodejs.org) 24, et [Claude Code](https://code.claude.com/docs/fr/setup) pour essayer le skill. Forke le dépôt sur GitHub, puis :

```bash
git clone https://github.com/<toi>/koe
cd koe
git remote add upstream https://github.com/Rateur/koe
git fetch upstream
git switch --no-track -c fix/what-it-does upstream/dev
```

Pour le site et sa doc :

```bash
npm install
npm run dev
```

Pour utiliser ta version du skill dans Claude Code, depuis le même dossier :

```bash
claude plugin marketplace add ./ --scope local
claude plugin install koe@koe --scope local
```

Ouvre ensuite une nouvelle conversation dans ce dossier. Après un autre changement, une nouvelle conversation suffit. Pour tout enlever :

```bash
claude plugin uninstall koe@koe --scope local
claude plugin marketplace remove koe --scope local
```

> [!NOTE]
> Si tu as déjà installé Koe dans Claude Code depuis GitHub, lance plutôt `claude --plugin-dir ./plugins/koe`. Cette session utilise ta version, et il n’y a rien à enlever après.

## Avant de pousser

Lance les mêmes vérifications que GitHub :

```bash
npm run lint && npm run check && npm test && npm run build
```

Si tu as touché au skill ou au plugin, ajoute celles-ci :

```bash
claude plugin validate .
claude plugin validate plugins/koe --profile directory
```

Sur ta première pull request, les vérifications démarrent quand je les approuve.

Le travail fait avec une IA est le bienvenu si tu l’as essayé et que tu sais expliquer chaque ligne.

## Discuter

Les questions et les idées vont dans les [Discussions](https://github.com/Rateur/koe/discussions), les bugs dans les [issues](https://github.com/Rateur/koe/issues/new/choose). Un problème de sécurité passe par un [signalement privé](https://github.com/Rateur/koe/security/advisories/new).

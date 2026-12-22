---
title: Dépannage
description: Koe ne démarre pas, un mot a été mal entendu, Claude s’ouvre vide, et les autres problèmes que tu peux rencontrer.
---
## Koe ne démarre pas

- **Regarde si Claude l’a bien.** Tape `/` dans la zone de message et cherche Koe. S’il n’y est pas, reprends [l’installation](../getting-started/).
- **Dans l’appli Claude, vérifie deux réglages.** Les compétences demandent l’exécution de code, dans **Paramètres › Capacités** (les versions récentes l’appellent **Créer et modifier des fichiers**). Koe doit aussi être activé dans ta liste de compétences.
- **Dans Claude Code, recharge.** Après une installation, ouvre une nouvelle session ou lance `/reload-plugins`.
- **Relis ce que la dictée a écrit.** « Koe » est un mot japonais, et la dictée peut en écrire un autre. Dis plutôt « transforme ça en prompt » : ça lance Koe aussi.

## Claude répond au lieu d’écrire le prompt

Koe n’a pas démarré, et Claude a pris ta note pour une demande à exécuter. Commence par « Koe », ou tape `/koe` dans Claude Code avant de dicter. Si la note est déjà partie, dis « transforme ça en prompt ».

Si Koe a bien démarré et qu’il a quand même fait le travail, c’est un bug : [signale-le](#autre-chose).

## Un mot a été mal entendu

Quand Koe a un doute, il écrit sa meilleure hypothèse avec ce qui a été entendu entre crochets, et liste le mot au-dessus du prompt, sous « Mots à vérifier ». Dis-lui le bon mot, ou corrige toi-même avant d’envoyer le prompt.

Un mot qui a l’air plausible peut lui échapper. Relis les noms et les chiffres.

## Claude s’ouvre sans ta note

Le site met ta note dans le lien qui ouvre Claude, et une note de plus de 500 mots environ peut ne plus y tenir. Claude s’ouvre alors vide. Ta note est dans ton presse-papiers avec les consignes de Koe : colle-la.

Si le site te dit que ton navigateur bloque la copie, autorise-la et réessaie. Les navigateurs intégrés à des applis comme TikTok ou Instagram la bloquent souvent : ouvre [koe.rateur.fr](https://koe.rateur.fr) dans ton navigateur habituel.

Une fois Koe installé, tu dictes directement dans Claude, sans passer par le lien.

## La dictée écrit dans la mauvaise langue

- **Claude Code.** `/voice` écoute en anglais tant que tu n’as pas choisi une autre langue dans `/config`. S’il ne connaît pas la tienne, il te prévient et revient à l’anglais.
- **Windows.** La saisie vocale suit la langue de ton clavier. **Win + Espace** passe à une autre.
- **Appli Claude, téléphone ou Mac.** Voir [Dicter](../dictation/).

## Un seul Claude joue toutes les voix du conseil

Une simple conversation Claude ne lance pas les agents d’un plugin : un seul Claude joue donc les voix l’une après l’autre, et il te le dit. Ses avis sont moins indépendants.

Pour avoir des agents à part, installe le plugin et réunis le conseil dans Claude Code, dans Cowork, ou dans le nouveau Claude, où les conversations et Cowork ne font qu’un : ils [les font tourner](https://claude.com/docs/plugins/overview#compare-what-each-plugin-component-adds). Avec `koe.zip` ou `npx skills add`, Koe prend les agents que ton appli a déjà, si elle en a.

## Koe ne connaît pas le conseil

Le conseil est arrivé avec la version 0.2.0, et Koe ne se met pas à jour seul tant que tu ne l’as pas demandé. Pour Claude Code, lance ceci dans ton terminal, puis redémarre Claude Code :

```bash
claude plugin update koe@koe
```

Pour l’appli Claude et les autres agents, voir [Mettre à jour](../getting-started/#mettre-a-jour). La zone du site ne peut pas réunir le conseil.

## Le site s’affiche sans 3D

Le ruban de papier de la page d’accueil a besoin de WebGL 2. Sans lui, ou quand ton navigateur est réglé pour économiser les données, tu vois une image et les étapes en texte. Tout le reste marche pareil.

- [get.webgl.org/webgl2](https://get.webgl.org/webgl2/) te dit si ton navigateur l’a.
- S’il ne l’a pas, mets à jour ton navigateur et le pilote de ta carte graphique, puis active l’accélération graphique dans les réglages du navigateur. Dans Chrome, elle est dans **Paramètres › Système**.
- Si le ruban est là mais ne bouge pas, ton appareil demande moins d’animations et le site le respecte.

## Autre chose

Koe a perdu un détail ou en a inventé un ? [Envoie la note avec le prompt qu’il a écrit](https://github.com/Rateur/koe/issues/new?template=note.yml), et enlève d’abord ce qui est privé : les issues sont publiques. Pour le reste, [signale un bug](https://github.com/Rateur/koe/issues/new/choose) ou écris à [contact@rateur.fr](mailto:contact@rateur.fr).

Un problème de sécurité passe par un [signalement privé](https://github.com/Rateur/koe/security/advisories/new).

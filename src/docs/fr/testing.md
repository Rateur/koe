---
title: Comment Koe est testé
description: Douze notes, un juge qui ne sait pas quelle réponse vient de Koe, et un résultat qui penche pour Koe sans être statistiquement solide.
---
Claude comprend déjà une dictée brouillonne. Le test pose donc une seule question : répond-il mieux à un prompt de Koe qu’à la note elle-même ?

## Le test

Il y a 12 notes vocales écrites pour le test, 8 en français et 4 en anglais : un mail auquel répondre, un bug React, des menus pour la semaine, une lettre de motivation et d’autres. Chacune a ses « euh », une correction dite à voix haute et des mots mal entendus. Chacune est accompagnée de ce que la personne veut vraiment. Seuls les juges et la doublure qui répond à sa place le voient.

Pour chaque note :

1. Claude, avec Koe, transforme la note en prompt.
2. Un Claude répond à la note brute, et un autre répond au prompt.
3. Un juge note les réponses sur 10 sans savoir laquelle vient de Koe. Un second juge vérifie le prompt : les détails gardés, les lignes inventées.

Chaque côté peut poser des questions une fois, et la doublure y répond. Chaque note passe trois fois, ce qui fait 36 duels.

## Le résultat

Ces chiffres datent de novembre 2026, pour la version 2 des règles du skill, celle qui est publiée.

| | Note brute | Koe |
|---|---|---|
| Moyenne sur 10 (intervalle à 95 %) | 7,14 (± 0,42) | 7,61 (± 0,34) |
| Duels gagnés | 10 | 19 |
| Questions posées d’abord | 0 sur 36 | 6 sur 36 |

Les 7 autres duels sont des égalités. Dans les 6 où Koe a posé ses questions, sa réponse a gagné à chaque fois. Il a bien repris les 36 corrections dites à voix haute, et le second juge lui donne 9,7 sur 10 pour les détails gardés. Il a aussi inventé 3 lignes.

> [!WARNING]
> Ce résultat n’est pas statistiquement solide. Un test du signe donne p = 0,14 : le hasard peut expliquer l’écart. Ce que le test montre, c’est une direction.

## Le premier test était injuste

Dans la première version du test, quand le côté de la note brute répondait par des questions, il perdait d’office, alors que celles de Koe recevaient des réponses. Ça avantageait Koe. Dans le second test, les deux côtés ont le même droit de demander, et les chiffres du tableau viennent de là.

Ce premier test m’a quand même appris quelque chose. La version 1 du skill a perdu contre la note brute, 5 à 7 : elle ajoutait des règles que personne n’avait dites, et ne posait presque jamais de question. La version 2 a pour consigne d’ajouter seulement ce que tu as demandé, et de poser des questions quand il manque quelque chose.

## Ce qu’on ne sait pas

- **Sur de vraies dictées.** Un agent IA a écrit les 12 notes pour qu’elles ressemblent à de l’oral, et personne ne les a dictées. Si Koe rate une des tiennes, [envoie-la](https://github.com/Rateur/koe/issues/new?template=note.yml).
- **Avec un autre juge que Claude.** Les juges, la doublure et les réponses, c’est toujours Claude.
- **À quel point Koe aide.** Douze notes, c’est trop peu pour le chiffrer.
- **Pour d’autres usages.** Un modèle plus faible, ou un agent qui travaille pendant des heures, gagne peut-être plus à recevoir un prompt structuré. Je ne l’ai pas mesuré.

## Le conseil

J’ai essayé [le conseil](../council/) à la main, onze fois, en français et en anglais. Je sais donc qu’il fonctionne. Je n’ai pas mesuré la qualité de ses avis.

## Vérifie par toi-même

Les notes, le script et les chiffres sont dans [evals/](https://github.com/Rateur/koe/tree/main/evals), en anglais. Les réponses de chaque passage ne sont pas publiées. Tu y verras aussi les chiffres d’une version 3 : elle a passé le même test et n’est pas publiée. Le script est un workflow de Claude Code, et un commentaire au début dit quels fichiers il lui faut. Si tu veux améliorer le test, commence par [Contribuer](../contributing/).

---
title: Le prompt
description: À quoi ressemble un prompt de Koe, ce que contient chaque balise, et un exemple complet, de la note dictée au prompt.
---
Un prompt de Koe, c’est du texte simple, découpé en blocs par des balises XML. `<context>` en ouvre un et `</context>` le ferme : Claude distingue ainsi ta situation de ta demande. Anthropic [conseille les balises XML](https://platform.claude.com/docs/fr/build-with-claude/prompt-engineering/claude-prompting-best-practices#structure-prompts-with-xml-tags) quand un prompt mélange des consignes, du contexte et des documents.

## Les balises

| Balise | Ce que tu y trouves |
|---|---|
| `<context>` | Ta situation, pourquoi tu veux ça et pour qui |
| `<email>`, `<notes>`, `<draft>`… | Ce que tu as dicté ou que tu vas coller, dans une balise à son nom |
| `<examples>` | Les modèles que tu as donnés, s’il y en a |
| `<task>` | Ce que Claude doit faire |
| `<requirements>` | Tes contraintes, avec les raisons que tu as données |
| `<output_format>` | Le format, le ton et la longueur que tu as demandés |

Elles arrivent dans cet ordre, et Koe saute les blocs qui resteraient vides. Le nom des balises est en anglais. Le reste est dans la langue que tu as parlée.

## De la note au prompt

C’est l’exemple de la page d’accueil. La note dictée :

> bon alors en gros mon projet c’est une appli pour le club de foot de mon fils, euh les U11 de l’usine ivre, parce que chaque samedi c’est le bazar pour savoir qui emmène qui au match. Là tout passe par un groupe WhatsApp de quarante parents et les infos se perdent. Je voudrais que chaque parent dise combien de places il a dans sa voiture, et que l’appli répartisse les gamins. Ah et le coach doit pouvoir mettre la convocation, l’heure et l’adresse du stade. Je pensais la faire en Flutter, non pardon, appli web, parce que les parents n’installeront rien. Budget zéro, je fais ça le soir, et faut que ce soit prêt pour la reprise en septembre. Je sais pas trop par où commencer en fait.

Koe pose d’abord trois questions : le plan ou le code, un lien WhatsApp ou des comptes, et si tu codes déjà. La réponse :

> Le plan d’abord. Un lien suffit. Un peu de JavaScript.

Le prompt :

```xml
<context>
Je développe, le soir et sans budget, une application web pour l’équipe U11 du club de foot de mon fils, l’US Ivry [entendu : « l’usine ivre »]. Chaque samedi, savoir qui emmène qui au match est compliqué : tout passe par un groupe WhatsApp de quarante parents, et les infos se perdent. Je connais un peu JavaScript.
</context>

<task>
Aide-moi à planifier ce projet avant d’écrire du code.
</task>

<requirements>
- Chaque parent indique combien de places il a dans sa voiture, et l’application répartit les enfants.
- Le coach publie la convocation : l’heure et l’adresse du stade.
- Une application web plutôt que mobile, parce que les parents n’installeront rien.
- Les parents y entrent par un lien partagé sur WhatsApp, sans créer de compte.
- Tout doit être prêt pour la reprise en septembre.
</requirements>

<output_format>
Un plan par étapes jusqu’à septembre. Après le plan, ajoute ce à quoi je n’ai pas pensé.
</output_format>
```

D’où ça vient :

- Flutter a disparu, parce que la correction gagne. L’appli web reste, avec sa raison.
- « l’usine ivre » est devenu US Ivry, avec ce qui a été entendu à côté pour que tu vérifies.
- Le plan, le lien WhatsApp et le JavaScript viennent des réponses.
- La dernière ligne vient de « je sais pas trop par où commencer ».

## Une demande courte reste courte

Une demande simple donne quelques lignes, avec seulement les balises utiles. La version longue sert aux notes qui mélangent contexte, documents et contraintes. Le dépôt montre [quatre autres notes et ce que Koe en fait](https://github.com/Rateur/koe/blob/main/plugins/koe/skills/koe/references/examples.md), et la première est courte.

## Avant de l’envoyer

Cherche les crochets. `[Colle le mail ici]` garde la place de quelque chose que Claude n’a pas. `US Ivry [entendu : « l’usine ivre »]` signale un mot à vérifier : garde le bon et efface le reste.

## Où t’en servir

- **Dans la même conversation.** Dis « vas-y », et Claude exécute le prompt. Avant ça, il ne commence rien.
- **Dans une nouvelle conversation.** Copie le bloc, colle-le, remplis les crochets.
- **Dans Claude Code.** Lance Koe dans ton projet, et le prompt cite tes vrais fichiers.
- **Dans une autre IA.** C’est du texte simple, il se colle partout. Je ne l’ai testé qu’avec Claude : voir [Comment Koe est testé](../testing/).

Un prompt qui a bien marché peut resservir : change ce qu’il y a dans les balises et garde le reste.

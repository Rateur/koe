---
title: Le conseil
description: Avant d’écrire le prompt, Koe fait débattre plusieurs agents sur ton idée. Quand les réunir, ce que tu reçois et ce que ça coûte.
---
Certaines idées méritent une bonne dispute avant de devenir un prompt. C’est le rôle du conseil : un agent défend l’idée, un autre l’attaque, et trois autres la regardent depuis les métiers qu’elle touche. Tu lis, tu décides, puis Koe écrit le prompt.

## Quand le réunir

Réunis-le quand tu hésites et qu’un mauvais choix te coûterait cher : un produit à lancer, un prix, un appart à louer, un outil dont tout ton projet va dépendre. Pour un mail ou des menus, une note normale suffit.

Dis « koe conseil » et raconte l’idée, avec ce qui t’inquiète :

- « koe conseil : je veux vendre une appli aux clubs de foot, 15 euros par mois »
- « koe conseil, avec un avocat : j’aimerais louer mon appart pendant que je voyage »
- « koe conseil, en petit : est-ce que je passe le site sur Next.js ? »

Pour ça, il faut que Koe soit installé. La zone du site ne peut pas réunir le conseil.

## Ce que font les agents

Si la réponse dépend de quelque chose que toi seul sais, Koe te le demande d’abord, comme pour un prompt.

Ensuite, il résume ton idée en un paragraphe neutre, sans dire de quel côté tu penches : un agent qui sait ce que tu espères a tendance à te donner raison. Chaque agent reçoit ce paragraphe et un métier, et travaille seul. Aucun ne voit ce que les autres ont écrit.

Ils peuvent vérifier des faits sur le web, et lire les fichiers que tu as nommés. Ils ne modifient rien.

## Les métiers

Les deux camps siègent toujours. **Pour** défend ton idée le mieux possible, honnêtement. **Contre** imagine qu’un an a passé et que c’est un échec, puis dit pourquoi. Koe ajoute les trois métiers que ton idée touche le plus :

| Métier | Ce qu’il regarde |
|---|---|
| Architecte | Comment ça tient ensemble, et ce qui sera dur à défaire |
| Penseur | Si tu te poses la bonne question |
| Commercial | Qui en voudrait, et à quel prix |
| Utilisateur | La première minute avec, et le moment où il abandonne |
| Trésorier | L’argent et les heures que ça prend |
| Artisan | Ce qui prendra plus de temps que prévu, et ce qu’il faut couper |
| Gardien | La loi, la vie privée, la sécurité, et qui pourrait en souffrir |

### Nommer le tien

« Koe conseil, avec un avocat » donne une de ces trois places à un avocat. N’importe quel métier marche, même s’il n’est pas dans le tableau. Tu peux aussi demander plus de cinq voix, mais chacune consomme un peu plus de ton forfait.

### En petit

« Koe conseil, en petit » ne garde que les deux camps. Ça suffit pour un petit doute.

## Ce que tu reçois

Un seul rapport, court. Il s’ouvre sur le point qui fait tenir ou tomber ton idée, puis donne les raisons de chaque camp, une ligne par métier, et l’endroit où ils se contredisent. Il finit par le test le moins cher à faire cette semaine, et par l’avis de Koe.

Les sources sont des liens. Ce que personne n’a pu vérifier est présenté comme une supposition.

### Un vrai conseil, raccourci

Ce conseil a été lancé sur une idée inventée : vendre aux clubs de foot, 15 euros par mois, une appli qui répartit les enfants dans les voitures pour aller au match. « Je suis sûr qu’ils vont payer », disait la note.

> **Pour.** Le besoin est large : [94 % des 2 100 clubs interrogés en 2024](https://www.bevolt.com/fr-fr/automobile/actualites/voitures-electriques/216286-volkswagen-veut-aider-le-foot-amateur-a-passer-a-lelectrique/) dépendent de la voiture des joueurs ou de leurs parents.
>
> **Contre.** [Une appli le fait déjà](https://paperjam.lu/article/coolrool-appli-covoiturage-spo), gratuite pour les familles : un sponsor paie à leur place.
>
> **Le commercial.** Le coach dira oui, le trésorier du club dira non.
>
> **À tester d’abord.** Cette semaine, sans rien coder, demande au président de ton club : « Vous signez 180 euros pour la saison prochaine ? »

## Tu décides

Koe finit par une question : tu gardes, tu changes ou tu laisses tomber ? Réponds à voix haute, et il écrit le prompt à partir de ta réponse, même quand le conseil était contre toi.

Les objections que tu acceptes deviennent des exigences dans le prompt. Celles que tu refuses n’y sont pas, et le conseil non plus.

## Ce que ça coûte

Un conseil prend plusieurs minutes et consomme bien plus de ton forfait qu’un prompt, parce que chaque voix est un agent à part. « En petit » en lance deux au lieu de cinq.

Pour avoir des agents à part, il faut une appli qui sait en lancer, comme Claude Code ou Cowork. Dans une conversation qui n’en est pas capable, un seul Claude joue toutes les voix l’une après l’autre, et il te le dit. Ces voix sont moins indépendantes.

> [!NOTE]
> Quand un agent vérifie un fait sur le web, des détails de ton idée peuvent se retrouver dans une recherche. [Vie privée](../privacy/) en dit plus.

## Ce que ça ne prouve pas

Toutes les voix viennent du même modèle. Que cinq agents soient d’accord ne prouve pas grand-chose, et une bonne objection vaut plus qu’un décompte de voix. Ce que tu peux tirer d’un conseil, ce sont les raisons que tu n’avais pas vues, et un test à faire dans la vraie vie.

Je n’ai pas mesuré ce que vaut un conseil. [Le test à l’aveugle](../testing/) ne porte que sur les prompts de Koe.

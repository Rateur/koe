---
title: Utiliser Koe
description: Comment appeler Koe, ce qui se passe après ta note, et ce qu’il garde de ce que tu as dit.
---
Tu parles, Koe te rend un prompt, et tu décides de ce que tu en fais. Tant que tu n’as rien dit, le travail ne commence pas.

## Appeler Koe

Commence ton message par « koe », ou dis « transforme ça en prompt », puis parle. Dans Claude Code, tu peux aussi taper `/koe`. Le prompt revient dans la langue où tu as parlé.

Si tu appelles Koe sans rien ajouter, il te dit qu’il écoute. Dicte ta demande dans le message suivant.

Quand tu veux que Claude fasse la chose tout de suite, demande-lui directement, sans dire « koe ».

## Des notes à reprendre

- « koe : fais-moi les dîners de la semaine, on est quatre, pas de poisson, et jeudi faut que ce soit rapide à cause du judo »
- « transforme ça en prompt : réponds à Mme Garnier pour sa facture en retard, poli mais ferme »
- « koe : j’ai un entretien téléphonique jeudi chez Decathlon, aide-moi à me préparer »
- « koe : le paiement plante depuis la mise à jour de Next.js, Stripe renvoie une erreur, je veux un plan avant de toucher à quoi que ce soit »
- « koe, interviewe-moi : j’aimerais organiser un séminaire d’équipe mais rien n’est décidé »

Les tiennes peuvent être bien plus longues et bien plus en vrac. [Les exemples que lit Koe](https://github.com/Rateur/koe/blob/main/plugins/koe/skills/koe/references/examples.md) montrent quatre notes, dont une en anglais, et ce que Koe en fait.

## Quand Koe pose d’abord des questions

Parfois, le résultat dépend de quelque chose que toi seul sais : à qui c’est destiné, ou ce que veut dire « comme d’habitude ». Koe te pose alors jusqu’à trois questions courtes avant d’écrire. Réponds à voix haute, d’une traite, dans l’ordre que tu veux.

Il ne demande qu’une fois. Si tu laisses une question de côté, tu as quand même ton prompt, et ce prompt dit à Claude de te la poser avant de commencer.

Quand ton idée est encore floue, dis « koe, interviewe-moi ». Koe te pose alors quelques questions à la fois, jusqu’à pouvoir tout écrire.

## Les mots mal entendus

La dictée se trompe sur les noms. Quand Koe a un doute, il écrit sa meilleure hypothèse avec ce qu’il a entendu à côté, comme `Qonto [entendu : « Conto »]`, et liste ces mots au-dessus du prompt. Dis-lui lesquels sont faux, ou corrige-les toi-même après avoir copié.

## Les blancs à remplir

Si tu parles d’un mail, d’une annonce ou d’un message d’erreur que Claude n’a pas vu, le prompt lui garde une place : `<email>[Colle le mail de Paul ici]</email>`. Colle le texte à cet endroit avant d’envoyer le prompt. Si tu le lances dans la même conversation, envoie le texte en même temps que ton feu vert.

Dans Claude Code, Koe voit ton projet : il cite les vrais fichiers.

## Le lancer ou le copier

Le prompt arrive dans un seul bloc, qui se copie d’un geste. En dessous, Koe te demande s’il le lance ici ou si tu le copies.

- **Le lancer** : dis « vas-y ». Claude fait le travail dans la même conversation, et te redemande avant de supprimer, d’envoyer ou de publier quoi que ce soit.
- **Le copier** : colle-le dans une nouvelle conversation, ou dans une autre IA.

Relis-le d’abord. Si quelque chose cloche, dis-le à voix haute, comme à un collègue : « non, la réunion est mardi, et enlève le passage sur le budget ».

## Ce que Koe garde

| Tu dis | Le prompt dit |
|---|---|
| « une remise de 20 %, non pardon, de 10 % » | 10 % |
| « une petite appli » | une petite appli |
| « pas trop long, je le lis dans le train » | une réponse courte, et pourquoi elle doit l’être |
| « euh, bon alors en gros » | rien |

Les noms, les dates et les contraintes restent, avec les raisons que tu as données, même si le prompt s’allonge.

## Ce que Koe n’ajoute pas

Koe a pour consigne de n’écrire que ce que tu as dit : pas de fait, d’exemple ou de limite de longueur inventés. Il y a une exception. Quand ta note le demande, le prompt gagne une phrase sur la façon dont Claude doit travailler : te montrer un plan avant de toucher à ton code, par exemple. [Le prompt](../prompt/) détaille chaque partie.

> [!WARNING]
> Koe, ce sont des consignes, et Claude peut déraper. Dans le [test à l’aveugle](../testing/), 3 lignes que personne n’avait dites se sont glissées dans les prompts, sur 36 passages. Relis le tien avant de le lancer.

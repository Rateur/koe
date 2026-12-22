---
title: Dicter
description: Où trouver la dictée sur ton téléphone, sur Windows, sur Mac et dans Claude, et comment parler pour que Koe comprenne.
---
Koe travaille sur du texte. L’appli dans laquelle tu dictes change ta voix en mots, et Koe part de ces mots : n’importe quelle dictée fait l’affaire.

## Dans l’appli Claude

- **Sur téléphone** : touche le micro, à droite dans la zone de message, parle, puis touche la flèche pour envoyer. La première fois, Claude te demande ta langue. Pour la changer ensuite, va dans **Paramètres › Voix et dictée › Langue**.
- **Sur ordinateur**, sur le web ou dans l’appli de bureau : clique sur le micro de la zone de message, parle, puis envoie.

Sur téléphone, le français est encore en bêta, comme toutes les langues sauf l’anglais. Si le résultat est mauvais, essaie la dictée de ton appareil, plus bas.

> [!NOTE]
> Claude a aussi un mode vocal, qui est une conversation à voix haute. Pour Koe, prends la dictée : ta note arrive dans la zone de message, et tu peux la relire avant de l’envoyer.

## Avec le clavier du téléphone

Ça marche dans toutes les applis, et dans [la zone du site](https://koe.rateur.fr/?lang=fr#essayer).

- **iPhone** : touche le micro du clavier et parle. S’il n’y est pas, active l’option **Activer Dictée** dans **Réglages › Général › Clavier**. Il écoute dans la langue du clavier que tu utilises.
- **Android, avec Gboard** : touche le micro en haut du clavier et parle. Pour changer de langue, ajoute d’abord la tienne aux claviers de Gboard, puis touche l’abréviation en bas à gauche de la barre d’outils vocale.

## Sur Windows

Clique dans la zone de message, appuie sur **Win + H** et attends « Écoute… ». Windows a besoin d’une connexion internet pour ça.

Il écoute dans la langue de ton clavier : **Win + Espace** passe à une autre. La roue dentée de la petite fenêtre permet d’activer la ponctuation automatique.

## Sur Mac

Active **Dictée** dans **Réglages Système › Clavier**. Le menu **Raccourci**, à côté, te laisse choisir comment la lancer, par exemple en appuyant deux fois sur Fn. **Modifier**, à côté de **Langues**, ajoute la tienne.

Ensuite, clique dans la zone de message, utilise le raccourci et parle.

## Dans Claude Code

Claude Code a sa propre dictée. Lance `/voice` une fois pour l’activer. Ensuite :

1. Tape `/koe`, puis un espace.
2. Maintiens la barre d’espace et parle. Relâche-la pour arrêter.
3. Relis le texte, puis appuie sur Entrée.

Si tu préfères ne pas garder le doigt dessus, lance `/voice tap` : un appui sur la barre d’espace démarre, un deuxième envoie. Ça ne démarre que depuis un message vide, donc dis « koe » à voix haute au lieu de le taper.

### Choisir le français

Claude Code écoute en anglais tant que tu n’as pas choisi une autre langue dans `/config`. Ce réglage est aussi la langue dans laquelle Claude te répond.

### Si elle ne démarre pas

La dictée demande un compte Claude : elle ne marche ni avec une clé API, ni par SSH. Ta voix part chez Anthropic pour être changée en texte, et ça ne compte pas dans les limites de ton forfait. [La page de Claude Code sur la dictée](https://code.claude.com/docs/fr/voice-dictation) explique les messages d’erreur.

## Comment parler

Parle à Koe comme à un collègue qui n’était pas là.

- **Dis pourquoi.** « Avant vendredi », c’est une date. « Avant vendredi parce que mes parents arrivent » dit aussi à Claude ce qui compte, et la raison va dans le prompt.
- **Corrige-toi à voix haute.** « Mardi, non, mercredi », c’est très bien. La correction gagne, pas besoin de recommencer.
- **Explique les noms bizarres.** La dictée peut entendre « Conto » quand tu dis Qonto. « Qonto, la banque » donne à Koe de quoi s’y retrouver.
- **Dis ce que tu veux obtenir**, un mail ou un plan par exemple, et qui va le lire.

« Koe » aussi est un mot bizarre, et la dictée peut écrire autre chose. Dans ce cas, tape-le, ou dis « transforme ça en prompt ».

## Les longues notes

Parle aussi longtemps qu’il le faut. Les détails que tu sauterais en tapant sont souvent ceux qui aident.

Un long silence peut couper la dictée. Tes mots restent. Sur iPhone et sur Mac, elle s’arrête après 30 secondes sans parole. Dans les versions récentes de Claude Code, `/voice tap` s’arrête après une minute sans mots, ou au bout de dix minutes en tout. Relance la dictée, et la suite s’ajoute à ton texte.

Sur le site, une note de plus de 500 mots environ peut ne plus tenir dans le lien qui ouvre Claude. Claude s’ouvre alors vide. Le site a déjà tout copié : colle le texte.

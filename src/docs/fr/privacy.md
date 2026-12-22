---
title: Vie privée
description: Ce que le skill, le conseil et le site font de tes mots, et qui d’autre peut les voir.
---
Koe ne collecte rien. Le skill est un ensemble de consignes, et le site n’a pas de serveur derrière lui pour recevoir ta note.

## Le skill

Claude lit les consignes de Koe, et c’est tout : aucun script ne tourne. Ta note, tes réponses et le prompt restent dans ta conversation, donc Anthropic les traite comme le reste de tes messages. Avec un forfait personnel, tu choisis dans les **Paramètres › Confidentialité** de Claude si tes conversations servent à améliorer ses modèles : [Anthropic explique comment](https://privacy.claude.com/fr/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings).

Si tu utilises Koe dans une autre appli, ce sont les règles de cette appli qui valent.

## Ta voix

Koe ne reçoit jamais ta voix, seulement le texte que ta dictée a écrit. L’audio suit les règles de ton outil de dictée. Le `/voice` de Claude Code [l’envoie à Anthropic](https://code.claude.com/docs/fr/voice-dictation#requirements) pour le transcrire, et la saisie vocale de Windows [passe par un service en ligne de Microsoft](https://support.microsoft.com/fr-fr/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f). Voir [Dicter](../dictation/).

## Le conseil

Avec le plugin, les agents du conseil peuvent lire tes fichiers et chercher sur le web. Ils ne peuvent ni modifier un fichier, ni lancer une commande. Dans une appli où Koe se sert des agents de l’appli, ceux-ci gardent les outils qu’elle leur donne.

> [!WARNING]
> Pour vérifier un fait, un agent peut chercher sur le web, et des détails de ton idée peuvent alors se retrouver dans une recherche. Ne dis pas ce que tu ne taperais pas dans un moteur de recherche.

## La zone de texte de la page d’accueil

- **Pendant que tu écris**, ton texte reste dans la page. Le site ne l’enregistre pas et ne l’envoie pas.
- **Ouvrir dans Claude** met les consignes de Koe et ta note dans le lien qui ouvre claude.ai, et copie le même texte dans ton presse-papiers. Anthropic le reçoit quand le lien s’ouvre. Ta note fait partie de ce lien, elle peut donc rester dans l’historique de ton navigateur.
- **Copier pour une autre IA** écrit dans ton presse-papiers et n’envoie rien.

Une note [trop longue pour le lien](../troubleshooting/#claude-s-ouvre-sans-ta-note) va seulement dans ton presse-papiers. Le site ne lit jamais ton presse-papiers.

## Le site

Il n’y a ni cookie, ni mesure d’audience. La police, les images et la 3D viennent du site lui-même, et ce que tu cherches dans la doc ne quitte pas ton navigateur.

GitHub Pages l’héberge. GitHub [enregistre l’adresse IP de chaque visiteur](https://docs.github.com/fr/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) pour des raisons de sécurité, et sa [déclaration de confidentialité](https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement) dit ce qu’il en fait. L’éditeur et l’hébergeur sont dans les [mentions légales](../legal/).

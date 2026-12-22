<div align="center">
  <img src=".github/assets/logo.svg" width="104" height="104" alt="">
  <h1>Koe</h1>
  <p><b>Dicte ta demande comme elle vient. Claude reçoit un prompt qu’il comprend.</b></p>
  <p>
    <a href="https://github.com/Rateur/koe/releases/latest"><img alt="Dernière version" src="https://img.shields.io/github/v/release/Rateur/koe?style=flat-square&color=0E4A7B"></a>
    <a href="https://github.com/Rateur/koe/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Rateur/koe/ci.yml?branch=dev&style=flat-square&label=CI"></a>
    <a href="LICENSE"><img alt="Licence MIT" src="https://img.shields.io/github/license/Rateur/koe?style=flat-square&color=EC4A28"></a>
  </p>
  <p><a href="https://koe.rateur.fr/?lang=fr">Site</a> | <a href="https://koe.rateur.fr/fr/docs/">Doc</a> | <a href="#installer">Installer</a> | <a href="#contribuer">Contribuer</a> | <a href="README.md">English</a></p>
</div>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset=".github/assets/koe-fr.jpg">
  <img src=".github/assets/koe-fr.webp" width="860" alt="Une note dictée sur une appli de covoiturage défile. Koe raye ses « bon alors en gros » et ses « euh », pose trois questions, puis écrit le prompt structuré.">
</picture>

Koe (声, « voix » en japonais) est un skill gratuit pour Claude. Parle aussi longtemps que tu veux, hésitations et corrections comprises. Koe raye le bruit, te demande ce que toi seul sais, et écrit le prompt que tu aurais écrit avec du temps devant toi.

```
/plugin install koe --marketplace Rateur/koe
```

Ça, c’est pour Claude Code. Tu peux aussi l’installer dans [l’appli Claude](#dans-lappli-claude) ou dans [Codex, Cursor et d’autres agents](#dans-les-autres-agents), ou l’essayer [sans rien installer](#sans-rien-installer).

## De la note vocale au prompt

Quelqu’un dicte ça :

> koe : euh alors faut que je réponde à Mme Garnier, c’est la cliente du projet de site, en gros elle veut une remise de 20 %, non pardon, de 10 %, parce qu’on a livré le 22 et pas le 15, sauf que bon, elle a envoyé les photos le 12 au lieu du 1er, donc ça vient un peu d’elle. Je peux aller jusqu’à 5 %, c’est le max. Poli, mais j’ai pas envie de m’excuser pendant trois paragraphes, tu vois

Koe répond ça. C’est un vrai essai, où seuls les retours à la ligne ont changé :

```xml
<context>
Mme Garnier est la cliente de notre projet de site. Elle demande une remise de 10 % parce
que nous avons livré le 22 au lieu du 15. Mais elle a envoyé les photos le 12 au lieu du
1er, donc le retard vient un peu d'elle.
</context>

<client_message>
[Colle ici le message de Mme Garnier]
</client_message>

<task>
Écris ma réponse au message de Mme Garnier dans <client_message>.
</task>

<requirements>
Je peux aller jusqu'à 5 % de remise, c'est mon maximum.
</requirements>

<output_format>
Une réponse prête à envoyer, signée [ton nom]. Le ton est poli, sans s'excuser pendant trois
paragraphes.
</output_format>
```

Il te demande ensuite s’il lance le prompt ici, ou si tu le copies dans une autre conversation. Il ne fait jamais le travail demandé tant que tu ne l’as pas dit.

| Quand tu… | Koe… |
| :-- | :-- |
| te corriges : « 20 %, non pardon, 10 » | garde la correction |
| parles de quelque chose que Claude ne voit pas | laisse un emplacement pour le coller |
| dis un mot sans doute mal entendu | écrit sa meilleure hypothèse et ce qu’il a entendu : `Qonto [entendu : « Conto »]` |
| donnes une raison : « court, je le lis dans le métro » | garde la raison avec la demande |
| oublies un détail que toi seul connais | te le demande d’abord, en trois questions courtes au maximum, auxquelles tu réponds à voix haute |

Voir [d’autres exemples](plugins/koe/skills/koe/references/examples.md), et [à quoi sert chaque partie du prompt](https://koe.rateur.fr/fr/docs/prompt/).

## Réunir le conseil

![Un conseil sur l’idée « Je veux vendre l’appli 15 euros par mois aux clubs » : les raisons pour à gauche, les raisons contre à droite](.github/assets/council-fr.webp)

Tu hésites sur une idée ? Dis « koe conseil » et raconte-la. Un agent la défend, un autre l’attaque, et trois autres la regardent depuis les métiers qu’elle touche le plus, comme architecte, penseur ou commercial. Tu reçois les raisons de chaque camp, le point où ils se contredisent et ce qu’il faut tester d’abord. Tu décides, puis Koe écrit le prompt.

- « koe conseil : je veux vendre une appli aux clubs de foot, 15 euros par mois »
- « koe conseil, avec un avocat : j’aimerais louer mon appart pendant que je voyage »
- « koe conseil, en petit : est-ce que je passe le site sur Next.js ? » ne garde que les deux camps

Dans Claude Code ou Cowork, chaque voix est un agent à part, donc un conseil prend plusieurs minutes et consomme bien plus de ton forfait qu’un prompt. Dans une simple conversation, un seul Claude joue toutes les voix. [Comment marche le conseil](https://koe.rateur.fr/fr/docs/council/).

## Est-ce que ça aide ?

Je l’ai testé à l’aveugle, sur 12 notes vocales passées 3 fois chacune. La réponse de Claude au prompt de Koe a battu sa réponse à la note brute 19 fois sur 36, a perdu 10 fois et fait 7 égalités. C’est bon signe, pas une preuve (p = 0,14). Le résultat le plus net concerne les questions : les 6 fois où Koe en a posé d’abord, il a gagné.

Les notes ont été écrites pour le test, donc [les tiennes aideraient](#contribuer). Voici [les résultats et leurs limites](https://koe.rateur.fr/fr/docs/testing/), et [la méthode](evals/README.md), en anglais.

## Installer

### Dans Claude Code

```
/plugin install koe --marketplace Rateur/koe
```

Avant Claude Code 2.1.275, lance `/plugin marketplace add Rateur/koe`, puis `/plugin install koe@koe`. Pour mettre à jour, lance `claude plugin update koe@koe` dans ton terminal, puis redémarre Claude Code, ou active la mise à jour automatique dans **/plugin › Marketplaces**.

### Dans l’appli Claude

1. Ouvre **Plugins** dans la barre latérale, ou **Personnaliser › Plugins** si c’est ce que montre la tienne.
2. Clique sur **Ajouter › Ajouter une place de marché** et saisis `Rateur/koe`.
3. Ajoute Koe depuis **Découvrir**.

Il suit ensuite ton compte sur claude.ai, dans les applis de bureau et de téléphone, et dans Claude Code. Si ton compte n’accepte pas de place de marché, [installe le skill seul avec koe.zip](https://koe.rateur.fr/fr/docs/getting-started/#appli-claude-avec-koe-zip).

### Dans les autres agents

Pour Codex, Cursor, Gemini CLI et les autres agents qui lisent les skills :

```
npx skills add Rateur/koe
```

### Sans rien installer

Dicte dans la zone de [koe.rateur.fr](https://koe.rateur.fr/?lang=fr). Elle ouvre Claude avec les consignes de Koe et ta note, ou les copie pour une autre conversation. Le conseil, lui, demande que Koe soit installé.

## Utiliser

Commence par « koe », ou dis « transforme ça en prompt », puis parle. Dans Claude Code, tape `/koe` et dicte avec `/voice` (choisis d’abord le français dans `/config`, sinon la dictée écoute en anglais).

- « koe : j’ai un entretien téléphonique jeudi chez Decathlon, aide-moi à me préparer »
- « koe : le paiement plante depuis la mise à jour de Next.js, Stripe renvoie une erreur, je veux un plan avant de toucher à quoi que ce soit »
- « koe, interviewe-moi : j’aimerais organiser un séminaire d’équipe mais rien n’est décidé »

Koe répond dans la langue que tu parles.

## La doc

| Page | Ce que tu y trouves |
| :-- | :-- |
| [Bien démarrer](https://koe.rateur.fr/fr/docs/getting-started/) | Installer Koe pas à pas, dicter une première note, le mettre à jour, le supprimer |
| [Utiliser Koe](https://koe.rateur.fr/fr/docs/using/) | Comment l’appeler, ce qui se passe après ta note, ce qu’il garde |
| [Dicter](https://koe.rateur.fr/fr/docs/dictation/) | Où trouver la dictée sur chaque appareil, et comment parler pour que Koe comprenne |
| [Le conseil](https://koe.rateur.fr/fr/docs/council/) | Quand le réunir, qui y siège, ce qu’il coûte |
| [Vie privée](https://koe.rateur.fr/fr/docs/privacy/) | Koe ne lance aucun script et ne collecte rien. Les agents du conseil peuvent chercher sur le web |
| [Dépannage](https://koe.rateur.fr/fr/docs/troubleshooting/) | Quand Koe ne démarre pas, ou répond au lieu d’écrire le prompt |

## Feuille de route

- [ ] Koe testé sur de longues dictées réelles
- [ ] Choisir à quel point Koe remet une idée en question
- [ ] Une adresse propre à la version anglaise du site
- [ ] Koe dans l’annuaire de plugins d’Anthropic

[Le changelog](CHANGELOG.md) dit ce que change chaque version (en anglais). Pour être prévenu des suivantes, clique sur **Watch › Custom › Releases**.

## Contribuer

Koe veut dire voix, et la tienne est la bienvenue. La plupart de ces façons d’aider ne demandent aucun code :

| Tu veux… | Fais ça |
| :-- | :-- |
| Montrer une note que Koe a ratée | [Envoie-la avec le prompt qu’il a écrit](https://github.com/Rateur/koe/issues/new?template=note.yml), sans les détails privés. C’est ce qui aide le plus |
| Proposer une idée ou poser une question | [Ouvre une discussion](https://github.com/Rateur/koe/discussions) |
| Signaler un bug | [Ouvre une issue](https://github.com/Rateur/koe/issues/new/choose) |
| Corriger la doc | Clique sur **Corriger cette page sur GitHub** en bas de [n’importe quelle page](https://koe.rateur.fr/fr/docs/using/) |
| Améliorer le skill | Modifie [SKILL.md](plugins/koe/skills/koe/SKILL.md), un simple texte, et montre deux notes avant et après |
| Travailler sur le site | C’est du TypeScript et du Three.js, dans [src/](src) |

Pour envoyer un changement :

1. Au-delà d’une petite correction, ouvre d’abord une issue, pour que personne ne travaille pour rien.
2. Forke le dépôt, puis pars de la branche `dev` :

   ```bash
   git clone https://github.com/<toi>/koe && cd koe
   git remote add upstream https://github.com/Rateur/koe
   git fetch upstream
   git switch --no-track -c fix/ce-que-tu-corriges upstream/dev
   npm install && npm run dev
   ```

3. Lance ce que lance la CI : `npm run lint && npm run check && npm test && npm run build`
4. Ouvre une pull request **vers `dev`**. GitHub propose `main` : change-la.

[Le guide de contribution](.github/CONTRIBUTING.md) (en anglais, avec [une version courte en français](https://koe.rateur.fr/fr/docs/contributing/)) dit le reste : comment essayer le skill sur ton ordinateur, ce que je regarde en relecture, et comment marchent les branches. Tout le monde suit le [code de conduite](.github/CODE_OF_CONDUCT.md), et les agents de code commencent par [AGENTS.md](AGENTS.md).

Pas le temps ? [Une étoile](https://github.com/Rateur/koe) prend un clic et aide d’autres gens à trouver Koe.

## Licence

[MIT](LICENSE). La police du site, Recursive d’Arrow Type, est sous [licence SIL Open Font License](public/fonts/OFL.txt).

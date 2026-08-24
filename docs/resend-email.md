# Envoi direct des messages de contact avec Resend

## Architecture

Le formulaire de contact envoie une requête `POST` à `/.netlify/functions/contact`. La Netlify Function transmet uniquement les champs validés à l’API HTTPS `https://api.resend.com/emails`; la clé Resend reste exclusivement dans l’environnement de la Function. Chaque message est adressé à `rhazouanekaouthar@gmail.com` uniquement lorsqu’un expéditeur vérifié est configuré.

Le flux ne passe plus par `mailto` et n’ouvre donc pas le client de messagerie du visiteur. La réponse à l’adresse saisie par le visiteur est conservée via le champ `reply_to` de Resend.

## Secrets et configuration

| Variable | Obligatoire | Utilisation |
|---|---:|---|
| `RESEND_API_KEY` | Oui | Autorise l’appel serveur à l’API Resend. Elle ne doit jamais être préfixée par `VITE_` ni exposée au code client. |
| `RESEND_FROM_EMAIL` | Non avant déploiement, obligatoire pour envoyer | Adresse ou expéditeur utilisé dans le champ `from`, par exemple `Kaouthar Rhazouane <contact@mydomain.com>` après vérification d’un domaine réel. En l’absence de valeur, l’envoi est bloqué proprement et aucune requête d’e-mail n’est envoyée. |

La clé doit être ajoutée dans les variables d’environnement chiffrées de Netlify, jamais dans un fichier `.env` versionné, le HTML ou le bundle JavaScript. Les tests de la Function utilisent un `fetch` simulé et n’envoient aucun message réel.

## Expéditeur et domaine

Avant la mise en production, configurer dans Resend un domaine d’envoi autorisé et utiliser une adresse de ce domaine dans `RESEND_FROM_EMAIL`, par exemple `Kaouthar Rhazouane <contact@mydomain.com>` une fois le domaine réel choisi et vérifié. Cette valeur d’exemple n’est pas enregistrée dans le projet. Les enregistrements DNS demandés par Resend doivent être publiés et vérifiés avant tout envoi réel. L’adresse destinataire reste fixée côté serveur à `rhazouanekaouthar@gmail.com`.

Tant qu’aucun domaine ni sender vérifié n’existe, ne pas renseigner de valeur inventée : le backend renvoie un état d’indisponibilité contrôlé et n’appelle pas l’API d’envoi. Après déploiement et vérification DNS, il suffira d’ajouter l’adresse `from` réelle dans `RESEND_FROM_EMAIL` ; le formulaire et la route ne devront pas être réécrits.

## Protections incluses

La Netlify Function valide côté serveur le nom, l’e-mail et le message avec des limites de longueur. Elle rejette les entrées invalides avant tout appel externe, ignore silencieusement un honeypot rempli par un robot, limite les tentatives à cinq par adresse IP sur quinze minutes, refuse les corps supérieurs à 16 Ko et interrompt la requête Resend après dix secondes. Les détails retournés par Resend ne sont pas transmis au visiteur ; la Function journalise uniquement un extrait contrôlé de l’erreur fournisseur.

Cette limitation est conservée en mémoire du processus. Elle convient à une protection minimale d’un portfolio ; si le volume ou le trafic augmente, la limite devra être déplacée vers un stockage partagé ou une protection en amont.

## Vérification locale

Installer les dépendances, vérifier le typecheck et exécuter les tests sans envoyer de message réel :

```bash
pnpm install
pnpm run check
pnpm test
pnpm run build
```

La Function Netlify est déployée automatiquement depuis `netlify/functions/contact.ts` lorsque le dépôt est connecté à Netlify. Le serveur full-stack Manus se lance avec :

```bash
NODE_ENV=development pnpm run dev
```

Pour le mode production local :

```bash
pnpm run build
NODE_ENV=production pnpm run start
```

La vérification fonctionnelle doit utiliser une adresse de test et être réalisée seulement lorsque l’envoi réel est explicitement souhaité. Les tests inclus utilisent un `fetch` simulé pour inspecter le destinataire et le payload sans contacter la route `/emails` de Resend.

## Mise en service

Après le checkpoint validé, connecter le dépôt à Netlify et vérifier que le répertoire de Functions est `netlify/functions`. Ajouter `RESEND_API_KEY` et `RESEND_FROM_EMAIL` dans les variables d’environnement Netlify, sélectionner les contextes de déploiement nécessaires, puis redéployer. Tester ensuite un seul message depuis le formulaire, confirmer sa réception dans `rhazouanekaouthar@gmail.com`, puis vérifier que la réponse vers l’adresse du visiteur fonctionne.

Ne jamais afficher, journaliser ou copier la valeur de `RESEND_API_KEY` dans le frontend, les captures d’écran, les messages de support ou le dépôt Git.

## Références officielles

- [1] [Resend — Send Email API](https://resend.com/docs/api-reference/emails/send-email)
- [2] [Resend — Domains](https://resend.com/docs/dashboard/domains/introduction)

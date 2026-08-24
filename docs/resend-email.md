# Envoi direct des messages de contact avec Resend

## Architecture

Le formulaire de contact envoie une requête `POST` à `/.netlify/functions/contact`. La Netlify Function transmet uniquement les champs validés à l’API HTTPS `https://api.resend.com/emails`; la clé Resend reste exclusivement dans l’environnement de la Function. Chaque message est adressé à `rhazouanekaouthar@gmail.com` uniquement lorsqu’un expéditeur vérifié est configuré.

Le flux ne passe plus par `mailto` et n’ouvre donc pas le client de messagerie du visiteur. La réponse à l’adresse saisie par le visiteur est conservée via le champ `reply_to` de Resend.

## Secrets et configuration

| Variable | Obligatoire | Utilisation |
|---|---:|---|
| `RESEND_API_KEY` | Oui | Autorise l’appel serveur à l’API Resend. Elle ne doit jamais être préfixée par `VITE_` ni exposée au code client. |
| `RESEND_FROM_EMAIL` | Oui pour chaque envoi | Pour un test sans domaine, utiliser `onboarding@resend.dev` uniquement si le destinataire est l’adresse e-mail associée au compte Resend. Pour la production, utiliser un sender appartenant à un domaine vérifié. En l’absence de valeur, l’envoi est bloqué proprement et aucune requête d’e-mail n’est envoyée. |

La clé doit être ajoutée dans les variables d’environnement chiffrées de Netlify, jamais dans un fichier `.env` versionné, le HTML ou le bundle JavaScript. Les tests de la Function utilisent un `fetch` simulé et n’envoient aucun message réel.

## Expéditeur et domaine

Pour un test immédiat sans domaine, Resend permet d’utiliser `onboarding@resend.dev`, mais uniquement pour envoyer à l’adresse e-mail associée au compte Resend [3]. Dans Netlify, définir `RESEND_FROM_EMAIL` sur `onboarding@resend.dev` sans modifier le code. Pour la mise en production, configurer dans Resend un domaine d’envoi autorisé et utiliser un sender appartenant à ce domaine vérifié, par exemple `Kaouthar Rhazouane <contact@mydomain.com>` une fois le domaine réel choisi. Les enregistrements DNS demandés par Resend doivent être publiés et vérifiés avant tout envoi général. L’adresse destinataire reste fixée côté serveur à `rhazouanekaouthar@gmail.com`.

Sans domaine vérifié, vous pouvez renseigner `RESEND_FROM_EMAIL=onboarding@resend.dev` pour un test ciblé vers l’adresse associée au compte Resend. Si `rhazouanekaouthar@gmail.com` n’est pas cette adresse de compte, Resend refusera l’envoi vers cette boîte avec une restriction 403 ; aucun changement de code ne corrigera cette limitation. Après vérification DNS, remplacez simplement cette variable par le sender réel ; le formulaire et la Function ne devront pas être réécrits.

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

Après le checkpoint validé, connecter le dépôt à Netlify et vérifier que le répertoire de Functions est `netlify/functions`. Dans l’environnement **Production**, conserver votre `RESEND_API_KEY` et ajouter `RESEND_FROM_EMAIL` avec la valeur `onboarding@resend.dev` pour le test, uniquement si `rhazouanekaouthar@gmail.com` est l’adresse associée au compte Resend. Redéployer, tester un seul message depuis le formulaire et confirmer sa réception. Pour répondre au visiteur, utiliser l’adresse indiquée dans le champ `reply_to`.

Ne jamais afficher, journaliser ou copier la valeur de `RESEND_API_KEY` dans le frontend, les captures d’écran, les messages de support ou le dépôt Git.

## Références officielles

- [1] [Resend — Send Email API](https://resend.com/docs/api-reference/emails/send-email)
- [2] [Resend — Domains](https://resend.com/docs/dashboard/domains/introduction)
- [3] [Resend — 403 Error Using resend.dev Domain](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)

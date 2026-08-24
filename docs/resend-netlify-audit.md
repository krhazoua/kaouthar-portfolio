# Audit du formulaire de contact — Resend + Netlify

## STATUS

| Élément | Statut | Détail |
|---|---|---|
| Contact form | PASS | Le formulaire existant conserve ses champs, sa validation email, son honeypot et ses états `Sending…`, succès et erreur. |
| Netlify Function | PASS | `netlify/functions/contact.ts` reçoit le `POST`, valide les données et appelle Resend côté serveur. |
| Resend integration | PASS | L’appel HTTPS `POST https://api.resend.com/emails` utilise `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, le destinataire fixe et `reply_to`. |
| API key security | PASS | La clé n’est jamais lue dans React, HTML ou le bundle statique ; elle est lue uniquement par la Function via `process.env`. |
| Netlify configuration | PASS | `netlify.toml` déclare `netlify/functions`, active le bundler esbuild et conserve le build Vite existant. |
| Email delivery readiness | READY AFTER CONFIGURATION | Le code est prêt. Les vrais e-mails commenceront après le déploiement Netlify, l’ajout des variables d’environnement et la vérification d’un sender Resend. |

## WHAT WAS WRONG

Le build Netlify était configuré comme un site statique uniquement. Aucun dossier de Functions n’était déclaré et aucune Function d’envoi n’était déployée. Le navigateur appelait encore la procédure tRPC `/api/trpc`, qui appartient au serveur Express/Manus et n’est pas disponible dans le déploiement statique Netlify.

La logique Resend existait dans `server/contact.ts`, mais elle n’était pas accessible depuis le site Netlify. La documentation décrivait correctement cette limitation, mais le chemin demandé — visiteur vers Netlify Function vers Resend — n’était pas encore implémenté. Les tests de la nouvelle Function n’étaient pas inclus dans le périmètre Vitest initial.

## WHAT WAS FIXED

Le submit handler existant de `Home.tsx` envoie maintenant le même payload à `/.netlify/functions/contact`. Le design de `ContactDialog`, les champs, la validation côté client, le bouton de copie, le chargement, les toasts et les messages de succès/erreur n’ont pas été remplacés.

La Function `netlify/functions/contact.ts` a été ajoutée. Elle traite uniquement les requêtes `POST`, accepte `OPTIONS`, refuse les autres méthodes, limite la taille du corps à 16 Ko, valide `name`, `email`, `message` et `website` côté serveur, neutralise silencieusement le honeypot, applique une limite de cinq tentatives par adresse IP sur quinze minutes, refuse un sender absent ou invalide, utilise un timeout de dix secondes et masque les détails fournisseur au visiteur.

La Function envoie à Resend avec `Authorization: Bearer ${process.env.RESEND_API_KEY}`. Le destinataire reste fixé côté serveur à `rhazouanekaouthar@gmail.com`; l’adresse du visiteur est utilisée uniquement dans `reply_to`. Aucun secret n’a été ajouté au frontend, au HTML ou au build statique.

`netlify.toml` déclare désormais `netlify/functions` et le bundler esbuild. Les tests Netlify sont inclus dans Vitest. Les tests, le typecheck, le bundle indépendant de la Function et les builds Netlify/full-stack ont été validés.

## WHAT I MUST DO IN NETLIFY

Dans Netlify, ouvrir **Site configuration → Environment variables** et ajouter les variables suivantes au scope **Functions** et aux contextes de déploiement utilisés :

| Variable | Valeur à fournir | Scope |
|---|---|---|
| `RESEND_API_KEY` | La clé Resend existante, saisie directement dans Netlify et jamais dans GitHub, le frontend ou ce dépôt | Function / server runtime |
| `RESEND_FROM_EMAIL` | Un sender réel appartenant à un domaine vérifié, par exemple `Kaouthar Rhazouane <contact@votre-domaine-réel.com>` après avoir choisi votre domaine | Function / server runtime |

Ensuite, connecter le dépôt GitHub à Netlify, conserver `pnpm run build:netlify` comme Build command et `dist/public` comme Publish directory, puis vérifier que **Functions directory** est `netlify/functions`. Déclencher un nouveau déploiement après l’enregistrement des variables. La Function sera disponible à `/.netlify/functions/contact`.

Ne pas préfixer ces variables par `VITE_`. Ne pas les ajouter à `.env`, à `client/`, à `client/index.html`, à GitHub Actions ou à un fichier de configuration commité.

## WHAT I MUST DO IN RESEND

Dans Resend, ouvrir **Domains**, ajouter un domaine que vous contrôlez et publier exactement les enregistrements DNS SPF/DKIM demandés. Attendre que le domaine soit marqué comme vérifié. Créer ou utiliser une adresse d’expédition appartenant à ce domaine, puis placer cette adresse complète dans `RESEND_FROM_EMAIL` dans Netlify.

La clé Resend doit disposer de l’autorisation d’envoyer des e-mails depuis ce domaine. Elle doit rester enregistrée uniquement comme variable chiffrée Netlify sous `RESEND_API_KEY`. Le destinataire du portfolio est déjà fixé côté serveur à `rhazouanekaouthar@gmail.com`; aucune adresse destinataire n’est à ajouter dans le frontend.

## FINAL STATUS

Le système est **techniquement prêt** pour le flux suivant après déploiement :

> Visitor submits contact form → Netlify Function → Resend → `rhazouanekaouthar@gmail.com`

La réception de vrais e-mails n’est pas testable depuis le dépôt local sans déploiement Netlify et sans sender Resend vérifié. Après avoir ajouté les deux variables requises, déployer puis envoyer un seul message de test. Vérifier la réception, le dossier spam et la fonction de réponse vers l’adresse du visiteur.

## VALIDATION EFFECTUÉE

`pnpm run check` a réussi. La suite Vitest a réussi avec 23 tests dans 5 fichiers, dont quatre tests dédiés à la Function Netlify. Les builds `pnpm run build` et `pnpm run build:netlify` ont réussi. Un scan du frontend et du build statique n’a trouvé aucun secret de type clé Resend.

## References

[1]: https://docs.netlify.com/functions/overview/ "Netlify Functions overview"
[2]: https://docs.netlify.com/build/environment-variables/overview/ "Netlify environment variables"
[3]: https://resend.com/docs/api-reference/emails/send-email "Resend Send Email API"
[4]: https://resend.com/docs/dashboard/domains/introduction "Resend Domains"

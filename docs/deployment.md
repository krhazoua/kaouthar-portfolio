# Deployment Guide

This repository is prepared for GitHub source control and a Netlify static deployment. The GitHub repository is private, and the local `user_github` remote uses an HTTPS URL without an embedded access token.

## Netlify deployment mode

The `netlify.toml` file configures the following safe static build:

| Setting | Value |
|---|---|
| Build command | `pnpm run build:netlify` |
| Publish directory | `dist/public` |
| Node.js | 22 |
| pnpm | 10.4.1 |

The Netlify build publishes the Vite frontend only. The current Manus full-stack runtime contains Express/tRPC, OAuth, database helpers and the server-side Resend integration; those capabilities are built by `pnpm run build` and started with `pnpm start`. They are not automatically converted into Netlify Functions by this configuration. Netlify supports Express through serverless functions, but migrating the current full-stack runtime would be a separate deployment adaptation rather than a static configuration change [1].

For the current portfolio, the safest options are to use Netlify for the public static frontend while keeping server-side contact delivery on the supported Manus host, or to explicitly migrate the backend routes to Netlify Functions before expecting direct Resend delivery on Netlify.

## Secrets

Never commit `.env` files, API keys, access tokens or private certificates. Configure secrets in the hosting provider’s encrypted environment-variable settings instead of a repository file [2]. The following values are server-only or runtime configuration:

| Variable | Required for static frontend | Required for full-stack / contact delivery | Scope |
|---|---:|---:|---|
| `RESEND_API_KEY` | No | Yes, when sending is enabled | Server or Function only |
| `RESEND_FROM_EMAIL` | No | Yes, after a real sender/domain is verified | Server or Function only |
| `JWT_SECRET` | No | Yes for Manus authentication | Server only |
| `DATABASE_URL` | No | Yes for database features | Server only |
| `OAUTH_SERVER_URL` | No | Yes for Manus OAuth | Server only |
| `VITE_APP_TITLE` | Optional | Optional | Build-time public value |
| `VITE_ANALYTICS_ENDPOINT` | Optional | Optional | Build-time public value |
| `VITE_ANALYTICS_WEBSITE_ID` | Optional | Optional | Build-time public value |

A `VITE_` prefix means that a value can be included in browser code. Do not place `RESEND_API_KEY`, `JWT_SECRET`, `DATABASE_URL` or other server secrets behind a `VITE_` prefix.

Until a real Resend sender is verified, leave `RESEND_FROM_EMAIL` unset. The contact route then returns a controlled unavailable state and does not attempt an email delivery. After deployment, verify a real domain in Resend and set a sender such as `Kaouthar Rhazouane <contact@your-real-domain.com>` in the host’s encrypted environment settings; do not replace this with an invented domain.

## Local checks

Run the following commands before pushing changes:

```bash
pnpm install --frozen-lockfile
pnpm run check
pnpm test
pnpm run build
pnpm run build:netlify
```

The GitHub Actions workflow repeats these checks on pushes and pull requests to `main`. Netlify should be connected to the repository with automatic deploys enabled only after reviewing the build log and the environment-variable scopes.

## References

[1]: https://docs.netlify.com/build/frameworks/framework-setup-guides/express/ "Express on Netlify"
[2]: https://docs.netlify.com/build/environment-variables/overview/ "Netlify environment variables overview"
[3]: https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/ "Vite on Netlify"

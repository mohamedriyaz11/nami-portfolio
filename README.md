# Nithya Sree S · Portfolio

A single-page portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production check, run `npm run build` followed by `npm run preview`.

## Edit the portfolio

Update [portfolio.js](src/data/portfolio.js) to change the profile, résumé URL, projects or contact links. Set each project's `demo` and `github` fields when the URLs are available. Empty fields show disabled buttons. The original résumé and the optimized portrait are in `public/`.

The contact form validates its inputs and prepares a draft in the visitor's email app. The visitor sends the message there. The Email and Call links also open the visitor's device apps.

## Deploy

Push the project to a Git repository and import it into your chosen host.

| Host | Configuration |
| --- | --- |
| Vercel | Select the Vite preset. Use `npm run build` and output directory `dist`. |
| Netlify | Set the build command to `npm run build` and publish directory to `dist`. |

Set `VITE_SITE_URL` in the host's build environment to the published origin with no trailing slash so the Open Graph image has an absolute URL. Redeploy after changing it. [Vercel guide](https://vercel.com/docs/frameworks/frontend/vite) · [Netlify guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)

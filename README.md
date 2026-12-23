# Aswin — portfolio

My personal portfolio: a one-page site showing my projects, skills and a contact form.

**Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS · Framer Motion · Resend (contact form)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All text, projects, skills, stats and links live in [`src/app/data.js`](src/app/data.js):

- **Projects:** set `gitUrl` / `previewUrl` to show the Code and Live buttons (leave `null` to hide them). `image: null` shows a generated placeholder. `archived: true` keeps a project out of the default view until "Show all" is clicked.
- **Certifications:** add a credential link as `url` to make it clickable.
- **Stats:** project and certification counts are calculated from the lists, so they stay accurate.

Project screenshots go in `public/images/projects/`.

## Contact form

The form posts to `src/app/api/send/route.js`, which sends mail through the [Resend](https://resend.com) REST API. Set these environment variables in `.env.local` locally and in your hosting provider (e.g. Vercel → Project → Settings → Environment Variables):

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | Your Resend API key |
| `FROM_EMAIL` | A sender address on a domain verified in Resend |

## Deploy

Push to GitHub and import the repository in Vercel, then add the environment variables above.

## License

MIT, see [LICENSE](LICENSE).

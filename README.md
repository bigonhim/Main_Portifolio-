# bigoninc

Achim Biegon's portfolio: a page drawn by a pen plotter. Built with Next.js, React and TypeScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run build` makes the production version, `npm start` runs it. `npm run lint` and `npm run typecheck` check the code.

## Where things are

| To change | Open |
| --- | --- |
| Any words, skills, projects, jobs, links or what is on the shelf | `content/site.ts` |
| Colours, spacing, phone layout | `app/globals.css` |
| The layout of a sheet | `components/` |
| A drawing | `lib/plotter/drawings.ts`, `jobs.ts`, `skills.ts` and `shelf.ts` in the same folder |
| The logo animation at the start | `components/Loader.tsx` and `.loader` in `app/globals.css` |
| The music beside Interstellar | `music` in `content/site.ts` (Apple's 30-second preview, so the credit and link must stay) |
| The portrait | `lib/plotter/portrait.ts` and `lib/plotter/data/portrait.json` |
| The contact form | `components/MessageForm.tsx` and `app/actions.ts` |

## How the drawing works

Every picture is a list of pen strokes. `lib/plotter/plotter.ts` sizes each one to its place on the page, then inks them in order as they scroll into view while the arm follows the line. The portrait is engraved: parallel lines that swell in the shadows, thin out in the light and bend around the face. Visitors who prefer reduced motion see everything finished straight away.

## The contact form

Messages are sent by email through [Resend](https://resend.com). Create a free account **with the address that should receive the messages**, make an API key, copy `.env.example` to `.env.local` and paste the key in. On the live site, add the same `RESEND_API_KEY` to the host's environment settings. Until then the form offers to open the visitor's own email app instead.

## Going online

Set `NEXT_PUBLIC_SITE_URL` to the site's address so shared links show the right preview image.

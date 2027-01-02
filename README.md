# Avani D Poojary, portfolio

The source of [avanidpoojary.tech](https://avanidpoojary.tech): a homepage in eight sections and a case study for each project.

Built with Next.js, React, TypeScript and Tailwind CSS, and hosted on Vercel.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
```

Before publishing a change:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Change the content

All text lives in `data/`. Components only lay it out.

| File | Holds |
|---|---|
| `profile.ts` | Name, introduction, links, site address |
| `projects.ts` | Projects, in display order. `featured` gives a project a large preview |
| `skills.ts` | The expertise matrix and the capability orbits |
| `experience.ts`, `education.ts`, `achievements.ts`, `process.ts` | The remaining sections |
| `github-snapshot.ts` | Repository list used when GitHub cannot be reached |

Adding a project to `projects.ts` also adds its page, sitemap entry and structured data. A public repository is never shown until it is listed there.

To replace the resume, overwrite `public/resume/Avani_D_Poojary_Resume.pdf`.

## Services

| Service | Used for | When it is unavailable |
|---|---|---|
| GitHub public API, without a token | Dates of recent work, refreshed hourly | A dated copy is shown and labelled |
| Open-Meteo | Weather in Bengaluru, cached for 15 minutes | The weather is left out |
| Resend | Contact form | The form opens the visitor's email app |

The contact form needs `RESEND_API_KEY` in the environment, at build time and at run time.

## Structure

```text
app/          pages, API routes, sitemap, robots, icons
components/   layout, navigation, sections, projects, ui
data/         content
hooks/ lib/   behaviour and services
tests/        unit tests
```

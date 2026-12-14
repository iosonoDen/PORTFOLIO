# Dennis Oteri

Front end developer in Milan and Varese, open to work in Canton Ticino.
This repo is my portfolio: one page, two project pages, a CV to download.

**[dennisoteri.vercel.app](https://dennisoteri.vercel.app/)**

![Home page of the portfolio](docs/home.webp)

## What's on the site

- **Projects**: MARVELIST and Zafferano Milano, each with a screenshot and its own page at `/projects/<id>`
- **About Me**: how a PlayStation 1 and a CRT TV got me into this
- **Jobs Journey**: MADIC (Beta Testing Specialist, 2024 to now) and Vodafone (L2 Technical Support, 2022 to 2024)
- **Stacks**: the tools I ship with, grouped by what I use them for
- **Contacts**: email, LinkedIn, GitHub, Instagram. No form, just mail

## Stack

Next.js 15 as a static export, React 19, TypeScript, Tailwind CSS 3, Vitest.
Archivo and Space Mono for type, `#131211` background, `#F26B4F` accent.
Hosted on Vercel.

## Run it

Node 22, npm 10.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command              | Does                    |
| -------------------- | ----------------------- |
| `npm run build`      | Static export to `out/` |
| `npm start`          | Serves `out/`           |
| `npm run lint`       | ESLint                  |
| `npm run type-check` | TypeScript, no emit     |
| `npm test`           | Vitest                  |

`.env.example` has two optional variables: `NEXT_PUBLIC_SITE_URL` for link previews, `NEXT_PUBLIC_BASE_PATH` only if the site runs under a sub-path.

## Changing content

There is no CMS. Text and data live in `content/`:

| File            | Holds                                        |
| --------------- | -------------------------------------------- |
| `profile.ts`    | Name, role, location, stats, social links    |
| `work.ts`       | Projects and their detail pages              |
| `experience.ts` | Jobs                                         |
| `skills.ts`     | Stacks                                       |
| `site.ts`       | Navigation, About text, CV link, share image |

Images go in `public/images/`, the CV in `public/dennis-oteri-cv.pdf`.
Keep `width` and `height` in `content/` in step with the files: the static export serves images as they are, with no resizing.
`tests/content-assets.test.ts` fails if a path in `content/` points to a missing file.

## Layout

```
app/          pages, layout, metadata, global styles
components/   layout, sections, ui, motion
content/      everything the site says
lib/          small helpers
public/       images, logo, CV
tests/        Vitest
```

Almost everything renders on the server. Four small client components handle the mobile menu, the floating email button, the counters and the scroll reveal.
Motion is CSS only and turns off with `prefers-reduced-motion`.

## Releases

`main` is what's live: every push deploys to Vercel.
Each change goes through a `release/x.y.z` branch and a pull request. CI runs lint, type-check, tests and build on every pull request.
The version shown in the footer comes from `package.json`.

# Johnson — Creative Portfolio Theme for Astro

Johnson is a bold, single-person portfolio theme for designers and creatives. It pairs oversized display type with soft pastel colour, playful motion and a case-study layout that lets your work carry the page.

## Features

- **Pages:** home (hero + selected work), about (bio, experience, certifications, skills marquee, process), contact, case-study pages and a 404 page.
- **Content collection for projects.** Each case study is a JSON file in `src/content/work/` with typed fields (title, role, type, year, accent colour, images, overview/problem/solution copy). Pages and prev/next links are generated automatically.
- **GSAP motion:** a magnetic nav with a slide-in overlay menu, a scroll-driven colour shift behind the work list, stacked process cards, a looping word ticker, skill marquees and hover micro-interactions. Decorative loops respect `prefers-reduced-motion`.
- **Optimised images** through Astro's built-in `astro:assets`, which generates responsive `srcset`s at build time.
- **SEO:** per-page title/description, Open Graph and Twitter tags, canonical URLs, and a sitemap via `@astrojs/sitemap`.
- **Accessible:** real buttons for the menu, focus management, Esc to close the menu and lightbox, visible focus styles, and labelled form fields.
- Plain JavaScript, no TypeScript or UI framework. The only runtime dependency is GSAP.

## Getting started

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # production build to ./dist
npm run preview   # preview the production build
```

Requires Node.js 22.12 or newer.

## Make it yours

| What | Where |
|---|---|
| Name, email, tagline, nav links, social links | `src/data/site.js` |
| Experience, certifications, skills, process steps | `src/data/about.js` |
| Case studies | `src/content/work/*.json` (images in `src/assets/work/`) |
| Colours and typography | `:root` variables and type classes in `src/styles/global.css` |
| Deployed URL (canonical links, OG images, sitemap) | `site` in `astro.config.mjs` |

To add a project, copy one of the JSON files in `src/content/work/`, change the fields and point the image paths at your own files. `order` controls the position in the list.

### Contact form

The contact form ships without a backend. In `src/components/ContactForm.astro`, set the form's `action` to your form service (Formspree, Netlify Forms, Basin or your own endpoint) and remove the small demo script at the bottom of the file.

## Project structure

```text
src/
├── assets/          # images processed by astro:assets
├── components/      # page sections and shared UI (each with its own GSAP script)
├── content/work/    # case-study entries
├── data/            # site-wide and about-page content
├── layouts/         # BaseLayout (head, nav, footer)
├── pages/           # routes
└── styles/          # base, design and override stylesheets
public/              # fonts, icons, favicon
```

## Credits

- Typefaces: [General Sans](https://www.fontshare.com/fonts/general-sans) (Indian Type Foundry, ITF Free Font License) and [Outfit](https://fonts.google.com/specimen/Outfit) (SIL Open Font License).
- Animation: [GSAP](https://gsap.com/) (free standard license).
- Sample imagery is placeholder content only. Replace it with your own work before publishing.

## License

MIT. See [LICENSE](./LICENSE).

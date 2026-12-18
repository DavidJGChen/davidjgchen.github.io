# davidjgchen.github.io

David Chen's personal website, published at <https://davidjgchen.github.io>.

It is a static [Astro](https://astro.build) 7 site styled with Tailwind CSS 4
and daisyUI 5 (configured in `src/styles/global.css`), based on the
[Astro Academia](https://github.com/maiobarbero/astro_academia) template
(MIT License, see `LICENSE-astro-academia.txt`).

## Quick start

```sh
nvm use            # Node version from .nvmrc
npm ci             # install dependencies
npm run dev        # dev server with live reload at http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve dist/ locally, exactly as it will be published
npm test           # unit tests (search)
npm run check      # type check (astro check + tsc)
```

## Deploying

A push to `main` publishes the site. The GitHub Actions workflow
`.github/workflows/deploy.yml` first runs `npm test` and `npm run check`; if
they pass, it builds with `withastro/action` and deploys to GitHub Pages,
usually within a couple of minutes. A failing check stops the deploy. You can also run it
by hand from the Actions tab.

There is no staging environment, so run `npm run build && npm run preview`
before pushing.

## Where things live

| What | File |
| --- | --- |
| Name, title, research interests, social links, site URL, SEO text | `src/settings.ts` |
| Experience, education, skills, and projects/papers (CV page and home page) | `src/data/cv.ts` |
| Home page intro ("Currently / Previously") | `src/components/ui/Hero.astro` |
| Interests page text | `src/pages/research.astro` |
| Sidebar navigation and photo | `src/components/ui/Navbar.astro` |
| Light/dark theme names (must also be enabled in `src/styles/global.css`) | `src/settings.ts` (`lightTheme`, `darkTheme`) |
| Photos (resized at build time) | `src/assets/` |
| Project PDFs and thumbnails | `public/papers/`, `public/images/` |
| Link-preview (Open Graph) image | `public/images/og.jpg` |
| Resume PDF (linked from `/cv`) | `public/David_Chen_Resume.pdf` |

Pages are in `src/pages/` (`index`, `research`, `papers`, `cv`, `404`). The
shared page shell is `src/layouts/Layout.astro`, and the `<head>`/SEO tags
are in `src/components/Head.astro`.

### Adding a project

1. Put the PDF in `public/papers/` and a thumbnail in `public/images/`.
2. Add an entry to `publications` in `src/data/cv.ts`.

Keep the list newest-first. The home page and Projects page show entries in
file order. The CV page also sorts them by `time`.

Each project card gets a stable anchor from its PDF file name, e.g.
`/papers#misalignment`.

### Search

The search dialog (top bar, Ctrl/⌘ K) uses an index built at build time by
`src/pages/search-index.json.ts`, covering projects and any blog posts. The
code is in `src/components/ui/Search.astro` and `src/lib/search*.ts`. New
projects and posts are picked up automatically.

### Blog

The blog pages (`src/pages/blog/`) are inactive because there are no posts.
The "Blog" nav link appears automatically once a Markdown post exists in
`src/content/BlogPosts/`. See `src/content.config.ts` for the frontmatter
schema (`title`, `date`, `excerpt`, optional `tags`).

## Resume

The resume is maintained in a separate repository. Don't edit the PDF here
by hand.

```sh
npm run update-resume
```

This runs `./resume build website` in the resume repo and copies
`build/website.pdf` to `public/David_Chen_Resume.pdf`. Set
`RESUME_REPO=/path/to/resume` if the resume repo isn't in the script's
default location.

Only ever publish the **website** build, and check the PDF before committing
it. Rules for AI agents working in this repo are in `AGENTS.md`.

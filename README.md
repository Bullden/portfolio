# denys bulanov — personal site

Personal page built with Next.js (App Router), React 19, TypeScript and Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # unit tests (vitest)
npm run build
```

For the contact form copy `.env.example` to `.env.local` and fill at least one
channel (Telegram bot or Resend). Without it the form shows a friendly error.

## Structure

Components follow atomic design, each layer only imports from the layers below it.

```
src/
  app/              layout, page, global styles + theme tokens
  components/
    atoms/          Icon, Tag, TextField, SectionHeading, ThemeScript
    molecules/      ExperienceCard, TechTag, FilterStatus, FormField, ThemeToggle...
    organisms/      page sections, ContactForm, Sidebar, Spotlight
    templates/      page layouts (SplitLayout)
  config/site.ts    name, links, section list (edit this first)
  content/          resume data: experience, skills, education
  hooks/            scroll spy, tech filter, theme, text scramble, clipboard
  lib/              pure logic shared by client and server (validation, filtering)
  server/contact/   server action, delivery channels, rate limiter
  types/            shared content types
```

## How state works

- **Tech filter** — the URL (`?tech=React`) is the source of truth, read with
  `useSyncExternalStore`. Links keep the filter, no context or provider needed.
  Filtered-out roles only fade, so the content is still in the server HTML.
- **Theme** — a class on `<html>` + localStorage. A tiny inline script sets it
  before paint, so there's no flash on reload.
- **Contact form** — `useActionState` + a Server Action. The same validation runs
  on the client (instant feedback) and on the server (the real check). Then it's
  sent to Telegram and email in parallel, success if at least one channel worked.
  Honeypot field and a simple per-IP rate limit against spam.

Colors are CSS variables (`text-fg`, `text-muted`, `border-line`, ...) so components
don't know which theme is active.

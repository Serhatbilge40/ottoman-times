# Ottoman Times

A modern, multilingual news platform inspired by Ottoman aesthetics — built with Next.js 16, Supabase and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38BDF8) ![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- 📰 News platform with categories, authors, breaking-news ticker, featured articles
- 🌍 Multilingual — Deutsch · Türkçe · English (built-in language switcher)
- 🎨 Ottoman aesthetic — rich color palette, İznik tile patterns, Playfair Display serif
- 🌓 Dark mode — persistent, system-preference aware
- 🔖 Reader features — bookmarks, reading progress, share buttons, audio (TTS)
- 💬 Engagement — comments, likes/reactions
- 🔍 SEO — per-article metadata, sitemap, robots.txt, RSS feed
- 🛠️ Admin panel — Tiptap WYSIWYG editor, article CRUD, user management
- 🗄️ Supabase backend — Postgres + Auth + Storage + RLS

## 🚀 Getting Started

```bash
npm install
cp .env.example .env.local        # fill in Supabase credentials (optional)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without Supabase credentials the site transparently falls back to built-in mock data, so you can develop & demo offline.

### Database setup (optional)

Run the SQL files on your Supabase project in this order:

```
supabase/migrations/0001_initial.sql
supabase/seed.sql
```

## 📁 Project Structure

```
src/
  app/
    (public)/           # Public routes (home, article, category, author, search)
    admin/              # Admin dashboard (login, articles, users, media)
    api/                # API routes (newsletter)
    sitemap.ts          # Dynamic sitemap
    robots.ts           # robots.txt
    rss.xml/route.ts    # RSS feed
  components/
    article/            # Article cards, grid, hero
    layout/             # Header, Footer
    reader/             # Bookmarks, share, reading progress, audio player
    engagement/         # Comments, likes
    admin/              # Tiptap editor
    ui/                 # Primitives (Button, Badge, Container, Input)
  lib/
    supabase/           # Client + server Supabase clients
    data/               # Data-access layer with mock fallback
    i18n/               # Translation messages (de/tr/en)
    mock-data.ts        # Demo content
  types/
    database.ts         # Supabase types
supabase/
  migrations/           # SQL schema + RLS
  seed.sql              # Demo data
```

## 🎨 Design System

| Token                 | Hex        | Usage                        |
| --------------------- | ---------- | ---------------------------- |
| `--ottoman-red`       | `#8B0000`  | Primary brand color          |
| `--ottoman-gold`      | `#DAA520`  | Accent, borders, dividers    |
| `--ottoman-turquoise` | `#008B8B`  | Links, İznik tiles           |
| `--ottoman-green`     | `#2C5F2D`  | Wirtschaft category          |
| `--ottoman-ivory`     | `#FEFEFA`  | Light background             |

Fonts: **Playfair Display** (serif headings) · **Inter** (sans body).

## 📜 License

MIT
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Shleep 2.0

The new Next.js implementation lives in this folder so the original static application and its production deployment remain untouched.

## Local development

1. Install Node.js 20.9 or newer.
2. Run `npm install` inside this folder.
3. Run `npm run dev` and open http://localhost:3000.

## Current status

This is the first UI foundation: App Router, TypeScript, Tailwind CSS 4, responsive navigation and initial page layouts. The sleep-entry dialog is only a visual interaction and does not yet persist data. There are no real sleep records, accounts, analytics, or cloud database integration yet.

## Deployment preview

Import the repository into Vercel and set Root Directory to `v2`. Do not change the existing production project until Shleep 2.0 is tested and approved.

## Environment

Copy `.env.example` to `.env.local` when Supabase integration is added. Never commit real secrets.

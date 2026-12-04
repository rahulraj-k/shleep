# Shleep 2.0

## Direction
Build the next version as a production-oriented, responsive sleep-management app while keeping the existing `main` branch and live deployment unchanged.

## Product principles
- Use the supplied Shleep brand assets and the Deep Indigo `#0B1F4B`, Dusk Blue `#0B1DB8`, and Moonlight Cream `#FFF3D6` palette.
- Use a premium, calm night-inspired interface with accessible contrast and reduced-motion support.
- Never present demo or generated data as a user's real sleep history.
- Provide supportive, non-punitive guidance; do not diagnose medical conditions or claim precise sleep-cycle predictions.

## Planned stack
- Next.js App Router, TypeScript, Tailwind CSS
- Supabase Auth and PostgreSQL with row-level security
- Recharts for data visualizations and Lucide for interface icons
- Vercel deployment

## Core areas
1. Home and sleep logging (night sleep, naps, timer, latency, quality, notes, edit/delete)
2. My Plan (real-life commitments and adaptive sleep schedule)
3. Sleep Habit Detective and explainable sleep coach
4. No-Guilt Recovery Mode
5. Dreamscape milestones and rewards
6. Weekly Sleep Story, history calendar, and trends
7. Wind-down studio and profile/settings

## Delivery safeguards
- Develop on `shleep-v2`; do not modify `main` until the new version is reviewed and explicitly approved.
- Add database migrations, environment variable examples, validation, tests, and deployment instructions.
- Verify the production build and key user flows before release.

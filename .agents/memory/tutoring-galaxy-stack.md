---
name: Tutoring Galaxy stack
description: Architecture decisions and pointers for the Tutoring Galaxy EdTech platform
---

The platform is a pnpm monorepo with three main pieces:

1. **Frontend** — `artifacts/tutoring-galaxy` (React + Vite + Wouter + TailwindCSS v4 + Framer Motion + Recharts + shadcn/ui). Serves at path `/`.
2. **API** — `artifacts/api-server` (Express 5, port 8080, path `/api`). Built with esbuild. Routes: health, tutors, leads, assessments, leaderboard, stats.
3. **DB** — `lib/db` (Drizzle ORM + Postgres). Schema tables: `tutors`, `leads`, `assessments`, `leaderboard`.

**API hooks** — generated via Orval from `lib/api-spec`. All hooks live in `@workspace/api-client-react`. Key hooks: `useGetFeaturedTutors`, `useListTutors`, `useGetTutor`, `useGetLeaderboard`, `useGetPlatformStats`, `useSubmitLead`.

**Brand colors** — Deep Navy `#071A52` (primary), Gold `#F4C542` (accent/secondary), Tech Purple `#5B3FD4` (accent).

**Pages** — Home, Tutors, TutorProfile (`/tutors/:slug`), Assessment, Leaderboard, RegionPage (`/regions/:region`), Contact, About, GrowingStars.

**WhatsApp CTA** — `https://wa.me/923235094443` (used as the booking/contact CTA throughout).

**Why:** Contract-first API (OpenAPI → codegen) keeps front and back in sync without manual wiring.

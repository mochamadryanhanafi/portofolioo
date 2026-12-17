# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and tech hiring staff evaluating the owner as a developer candidate. They arrive from a job application, CV link, or LinkedIn, scan quickly, and need to answer "can this person build what we need?" within a minute or two: role, stack, shipped projects, proof (certificates, write-ups), CV, and a way to make contact.

Secondary: the owner, who maintains all public content through the protected admin panel.

## Product Purpose

A personal developer portfolio with a built-in CMS. Public pages present the owner's projects, write-ups, certificates, gallery, and contact form; the admin panel lets the owner publish and edit all of it without touching code. Success means a recruiter reaches a confident judgement fast and takes a next step (opens CV, views a project, sends a message).

## Positioning

The portfolio is itself a working fullstack product: public site plus authenticated admin, database-backed content, server-side validation. The site demonstrates the owner's engineering, not only describes it.

## Operating Context

- Recruiters skim on desktop between other candidates, and often on mobile from LinkedIn.
- CV is downloaded from the site (`cv_url`).
- All copy, names, images, and labels come from Supabase (`site_content` table and content tables), edited in `/admin`. Seed data in `src/lib/data.ts` is demo placeholder only.

## Capabilities and Constraints

- Stack: SvelteKit 2 + Svelte 5, TypeScript, Tailwind CSS v4, Supabase (auth + Postgres), Zod, Lucide icons, deployed via Cloudflare adapter/Wrangler.
- Public routes: `/`, `/about`, `/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/certificates`, `/contact`.
- Admin routes (`/login`, `/admin/**`) are out of scope for the current redesign and keep their incumbent look.
- Every visible string on public pages is CMS-driven via `SiteContent`; designs must handle arbitrary-length titles, missing images, and empty lists.
- Light/dark theme and preference controls exist and must keep working.

## Evidence on Hand

- Real content lives in production Supabase; none of it is in the repo. Do not fabricate projects, employers, metrics, or testimonials in templates or copy.

## Product Principles

1. Fast judgement: the role, stack, and best work are legible in the first viewport.
2. Proof over claims: projects, write-ups, and credentials carry the argument.
3. Content-agnostic: layouts survive whatever the owner publishes from admin.
4. The site is a work sample: its craft and performance are part of the pitch.

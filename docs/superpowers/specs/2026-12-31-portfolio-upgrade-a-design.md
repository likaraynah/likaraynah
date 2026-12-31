# Portfolio Upgrade A (from @Diko6677 15-repo list) — Design

**Date:** 2026-12-31  
**Project:** `likaraynah/likaraynah` (React 19 + Vite portfolio, Vercel)  
**Scope:** Option A — upgrade existing site (no rebuild). Approved by owner ("โอเค/ไปเลย").

## Intent / why
Make the existing portfolio feel sharper and smoother by applying relevant tools from the Diko6677 "15 free repos to build a website" list, without changing content, page structure, or deployment.

## Goals
- Smoother scrolling and tasteful reveal-on-scroll motion.
- Consistent UI icons where appropriate.
- Optional, privacy-friendly analytics hook (off by default).

## Non-goals / anti-goals
- No rebuild/migration (no Astro, no Tailwind/shadcn rewrite, no Three.js scene, no Cloudflare move).
- No content or route changes. No new pages. No visual rebrand.
- No hardcoded secrets/IDs.

## Approaches considered
1. **(Chosen) Targeted libs on current stack:** add `lenis` (smooth scroll), `gsap`+ScrollTrigger (reveal motion), `lucide-react` (UI icons), umami via env-gated script. Small, reversible, keeps React+Vite+Supabase+Vercel+CSS.
2. **Structural restyle:** Tailwind/shadcn + Three.js background. Rejected: invasive, near-rebuild, high regression risk for little value here.
3. **Quality-only:** Playwright/Lighthouse only. Rejected: no felt UX improvement (can be a follow-up).

## Design (how)
- **Lenis:** initialize once in `App.jsx` (or a small hook) on a rAF loop; destroy on unmount. Respect `prefers-reduced-motion` (skip/disable smooth). Update `ScrollToTop.jsx` to scroll via Lenis when present, else `window.scrollTo`.
- **GSAP:** `gsap.registerPlugin(ScrollTrigger)`. Add small reveal animations (fade/translateY) to hero copy/visual, section headings, project cards, about blocks, guestbook list items. Guard with `prefers-reduced-motion` (no motion) and clean up ScrollTriggers on unmount/route change. Keep existing preloader/orbit/typewriter/particle intact.
- **Lucide:** use `lucide-react` for the mobile menu toggle (Menu/X) in `Navbar.jsx`. Keep brand/social SVGs in `SocialIcons.jsx` unchanged (brand logos).
- **umami:** in `index.html`, inject the tracker script only when both `VITE_UMAMI_SRC` and `VITE_UMAMI_WEBSITE_ID` are defined (Vite HTML env replacement). No-op when unset. Document vars in `.env.example` (commented).
- **Styling:** reuse existing CSS variables/classes; add only minimal CSS hooks/classes needed for reveal initial state (and ensure content is visible when JS/motion disabled).

## Constraints / compatibility
- Respect `prefers-reduced-motion` for Lenis and GSAP.
- Keep Supabase guestbook behavior unchanged.
- Keep Vercel deploy + GitHub Pages redirect intact.
- No secrets committed.

## Verification
- `npm run build` succeeds.
- Manual smoke: navigate all routes, mobile menu toggles, guestbook loads/submits (when configured), scroll is smooth (and normal with reduced motion), no console errors.

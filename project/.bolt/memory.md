# Project memory

## Product intent & audience

- **Game:** "Streamer vs Científico" — arcade-style quiz where players guess whether a phrase was said by a streamer or a scientist.
- **Audience:** Spanish-speaking casual gamers; social sharing (WhatsApp, Discord, Telegram, Facebook) is a key acquisition channel.
- **Project phase:** Existing GitHub repo recovered and redeployed on vite-react; minimal, surgical changes only; original features preserved.
- **Production domain:** `https://www.streamervscientifico.lol` (hosted on Vercel).

## Brand personality & voice

- Playful, arcade, high-contrast "streamer vs scientist" duality.
- UI text and user-facing copy in Spanish (voseo: "Adiviná", "Jugá").
- Title styling: "STREAMER VS CIENTÍFICO" (uppercase).
- Creator's YouTube channel: Nise Dumplings (`https://www.youtube.com/@nisedumplings`).

## Visual design & UX direction

- Favicon: `public/mr.png` (MrBeast image) — user considers it a distinct element from social preview; do not replace or modify.
- Social share image: reuse `mr.png` via absolute URL (`https://www.streamervscientifico.lol/mr.png`) in og:image, twitter:image, and JSON-LD schema.
- Link cards ("Otro juegazo" / PromoCard section) group external site links: existing card for "¿Quién Obtuvo Más Votos?" plus new YouTube card with official YouTube SVG icon, matching existing card style (borders, shadows, icon size), opens in new tab.
- Do not change colors, typography, animations, or general layout.

## Decisions, constraints & rationale

- **Do not modify:** game logic, phrase mechanics, multiplayer, scores, rankings, matches, Supabase, auth, existing connections, page design, DNS/domain config.
- **No general refactors; no unnecessary dependencies; no deleting features.**
- Vercel Web Analytics integrated (`@vercel/analytics/react`, `<Analytics />` once at app root) — activates automatically on Vercel deploy.
- OG/Twitter metadata are static in `index.html` (no JS-dependent crawlers); Twitter card `summary_large_image`.
- Social platforms cache previews; use Facebook Sharing Debugger or similar to refresh after deploy.
- `.bolt/prompt` exists with global UI instructions (JSX + Tailwind + lucide-react, `@/` path alias, no extra UI packages unless necessary).

## Open questions & assumptions

- The site has no dedicated "Enlaces" section by that name; the "Otro juegazo" PromoCard is treated as the links section (user accepted placement there).
- Assumption: favicon `mr.png` remains served and accessible from the production domain for OG previews.
- Assumption: user will refresh cached social previews after publishing.
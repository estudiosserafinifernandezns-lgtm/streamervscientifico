# Project memory

## Product intent & audience

- **Game:** "Streamer vs Científico" — arcade-style quiz where players guess whether a phrase was said by a streamer or a scientist.
- **Audience:** Spanish-speaking casual gamers; social sharing (WhatsApp, Discord, Telegram, Facebook) is a key acquisition channel.
- **Project phase:** Existing GitHub repo recovered and redeployed on vite-react; minimal, surgical changes only; original features preserved.
- **Production domain:** `https://www.streamervscientifico.lol` (hosted on Vercel).
- **Monetization:** Site is being prepared for Google AdSense; verification script installed, no visible ads yet.

## Brand personality & voice

- Playful, arcade, high-contrast "streamer vs scientist" duality.
- UI text and user-facing copy in Spanish (voseo: "Adiviná", "Jugá").
- Title styling: "STREAMER VS CIENTÍFICO" (uppercase).
- Creator's YouTube channel: Nise Dumplings (`https://www.youtube.com/@nisedumplings`).
- Site copy may describe the game as "gratis" (free to play) — acceptable and does not contradict ads.

## Visual design & UX direction

- Favicon: `public/mr.png` (MrBeast image) — user considers it a distinct element from social preview; do not replace or modify.
- Social share image: reuse `mr.png` via absolute URL (`https://www.streamervscientifico.lol/mr.png`) in og:image, twitter:image, and JSON-LD schema.
- Link cards ("Otro juegazo" / PromoCard section) group external site links: existing card for "¿Quién Obtuvo Más Votos?" plus YouTube card with official YouTube SVG icon, matching existing card style, opens in new tab.
- Do not change colors, typography, animations, or general layout.

## Decisions, constraints & rationale

- **Do not modify:** game logic, phrase mechanics, multiplayer, scores, rankings, matches, lives system, Supabase, auth, existing connections, page design, DNS/domain config, favicon, OG metadata, existing SEO (except to remove ad-contradicting claims).
- **No general refactors; no unnecessary dependencies; no deleting features.**
- **AdSense integration (completed):** official script added once inside `<head>` of `index.html` with publisher ID `ca-pub-3728253260021513`, `async` + `crossorigin="anonymous"`; verified no duplication.
- **Ads stance:** No visible ad blocks, auto ads, pop-ups, popunders, reserved slots, or invented `data-ad-slot` values. Future plan (not yet implemented): a single discreet responsive banner below the main game content, only after Google approval.
- **Copy edits (completed):** Removed donation-section promise of an ad-free experience ("Prefiero no poner anuncios…") → shortened to a simple support request, preserving tone. "Juego online gratis" phrases in home/SEO intentionally kept (free content supports AdSense).
- Vercel Web Analytics integrated (`@vercel/analytics/react`, `<Analytics />` once at app root).
- OG/Twitter metadata are static in `index.html`; Twitter card `summary_large_image`. Social platforms cache previews; use Facebook Sharing Debugger to refresh after deploy.
- `.bolt/prompt` exists with global UI instructions (JSX + Tailwind + lucide-react, `@/` path alias, no extra UI packages unless necessary).

## Open questions & assumptions

- Assumption: favicon `mr.png` remains served and accessible from the production domain for OG previews.
- Assumption: user will refresh cached social previews after publishing.
- Pending: Google AdSense site review (may take hours to days); user monitors approval status in AdSense console.
- Future work: implement the responsive banner ad after approval — placement decided (below main game content) but no slot ID exists yet.
# Work index and anniversary preview — 16 December 2026

Local production-build preview: http://localhost:3002/?anniversary=preview
Development server: http://localhost:3000/

## Implemented

- Identity rail, three whole-row case links, always-visible illustrative inbox sample, slim experience and credentials, shared case-page rail.
- Larger yellow-shirt portrait with a loose crop and paper-cut frame (196px desktop, 116px phone).
- Public anniversary intro enabled only on 16 December 2026 WAT, once per browser-tab session. `?anniversary=preview` explicitly replays it for review.
- Real Three.js gift scene: rounded box walls, separate lid, curved satin ribbon, shadows, particles, rising card, and hinged cover. Loaded only when the intro is active; rendering resources are disposed when dismissed.
- 875-word anniversary letter in `src/lib/anniversary-letter.ts`; original `/letter` and `/anniversary` route content is unchanged.
- User's existing local David Bay Music recording of “Can't Help Falling in Love (Wedding Song)” copied into `public/gift/`. Starts on the opening gesture, loops at low volume, supports mute/resume, and stops on exit.
- Reduced-motion preference bypasses the animated sequence and opens the letter. Skip and Escape remain available; native dialog isolates background interaction and restores focus.

## Verification

- Production build and TypeScript passed. ESLint: zero errors; four pre-existing warnings in the original anniversary/letter components.
- Home checked at 320, 390, 768, 1024, 1440px without horizontal overflow.
- At 1440x900 all three project rows end by y=795 and CV is visible. At 390x844 the first project row ends by y=586.
- Keyboard order: CV, email, then exactly one focus stop for each project. Enter opens the gift/card; Escape returns focus to the identity heading and stops music.
- Music play, pause/resume, actual media progression, card-to-letter transition, and mobile scene visually verified in browser.
- 200% text enlargement checked at desktop and 390px without horizontal overflow. Native browser 200% zoom was not available through the in-app browser; this is a text-enlargement check, not a claim of native zoom coverage.
- Home, all three case URLs, CV PDF and music asset return HTTP 200 in production build. Paladin's Hub mobile navigation/rendering checked.
- WAT date gate tested immediately before start, at start, before end, and at end.
- Physical iPhone/Safari and reduced-motion browser emulation remain untested; reduced-motion logic reviewed.

## Publication

This version has NOT replaced the hosted preview or live site. User requested desktop and mobile screenshots before deployment. Review screenshots are in `docs/previews/work-index/`.

## Subsequent polish pass

- Added persistent light/dark switch using a scoped theme attribute, plus restrained page-entry, hover and color transitions. Reduced-motion disables these transitions.
- Added official KD Essence and Gloam assets; brand provenance in `public/brands/SOURCES.md`. KD Essence has an authentic public-site screenshot. Other cases use labelled workflow diagrams, not fabricated client evidence.
- Added tool logos to case pages and `/contact` with booking, direct email, validation, and an email-draft fallback when server email settings are absent. Automatic EmailJS delivery remains supported when configured. No real email or booking was sent during verification.
- Production build passed (same four unrelated existing ESLint warnings). Verified dark persistence across reload and routes, all three case navigation steps, contact handoff, empty/complete form validation, media loads, CV HTTP 200 and invalid API payload HTTP 400.
- Rechecked 320, 390, 768, 1024, 1440px: no horizontal overflow. First row ends at y=679 at390px; all three rows end at y=795 at1440px.
- New screenshots in `docs/previews/polish/`. Local production preview remains http://localhost:3002/ . Hosted deployment unchanged.

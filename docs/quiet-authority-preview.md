# Quiet Authority portfolio preview

This records the earlier design pass. See [the Dots review shipping notes](hiring-review-shipping.md) for the current implementation and verification results.

Prepared 16 December 2026 on `codex/quiet-authority-portfolio`. The live ayoadeyi.xyz deployment has not been changed.

## Design and content

- Ivory, ink, and burgundy palette with locally hosted Instrument Serif and Plus Jakarta Sans.
- Larger body copy (16–18px), navigation (14–16px), clearer headings, consistent section spacing, and 44px navigation targets.
- User-supplied yellow-shirt portraits in the hero and About, following the user's preferred brighter photographs. Optimized WebP assets with metadata removed; originals unchanged.
- Gloam experience added from the user's screenshot: Community Operations Manager, contract, Nigeria, October–December 2026, previous role.
- Existing work, testimonials, services, packages, credentials, and contact information retained. Three full case-study routes with individual sharing images.
- Project artwork explicitly labelled as a visual placeholder until real assets are available.

References reviewed: [Meng To](https://mengto.com/) and [Ceddc](https://ceddc.ch/), with examples discovered through [the Astra 6.3 gallery](https://github.com/coolbat/awesome-gpt-6-3-astra). These informed composition, hierarchy, and personality; the portfolio retains its own editorial direction appropriate to virtual assistance.

## Verification

- Full repository production build succeeds, including existing personal routes. TypeScript and diff whitespace checks pass.
- ESLint: no errors; four pre-existing warnings in unrelated anniversary/letter components.
- Homepage, all three case studies, each case-study sharing image, CV PDF, and sitemap return HTTP 200 locally. Unknown case study returns 404.
- Contact endpoint rejects invalid input and accepts the honeypot path without sending mail. Browser required-field validation and graceful missing-configuration error handling verified. No real test message sent.
- Desktop and 390px mobile layouts inspected. No mobile horizontal overflow; one H1; portrait high on the page. Mobile menu opens, Escape closes it, and focus returns. Service and FAQ disclosures work. Hosted navigation targets measure at least 44×44px.
- Hosted homepage and KD Essence case study inspected successfully.

## Lighthouse

Local production server, Lighthouse 13.5.0, simulated mobile, 16 December 2026. This is a lab result, not a field measurement or an audit of the protected Vercel URL. Subsequent changes add a 44px minimum width to navigation targets and replace the hero photograph with the preferred yellow-shirt portrait; these scores predate that photo change.

| Category | Score |
| --- | ---: |
| Performance | 97 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

LCP: 2.6 seconds. CLS: 0. Total blocking time: 10ms. The requested LCP under 2 seconds is not yet met. Real-user INP has not been measured; TBT is not INP. Homepage build output reports 109kB first-load JS. Production-only analytics can add to this and should be included in the final production budget check.

Local report: `artifacts/quiet-authority/lighthouse-mobile.report.html`; JSON and desktop/mobile screenshots are alongside it. Artifacts are intentionally untracked.

## Deployment and remaining items

Preview project: `ayomide-quiet-authority-preview`, Duke's Team. Deployment: `dpl_Frrw8nyc8gXkh5jk5tCPoq8YR6iE`. URL: https://ayomide-quiet-authority-preview-bul5zl2h2-duke-s-team.vercel.app. Preview protection remains enabled; use the temporary share link supplied in chat. The isolated preview excludes unrelated personal anniversary/letter pages and media; those remain in the repository.

Vercel classified the first new-project deployment as production despite an explicit preview request. It was cancelled before becoming ready. Subsequent deployments are verified preview targets, without production aliases. The original domain and live project were not touched.

The live project belongs to a different Vercel account. Its EmailJS environment settings are absent from this isolated preview, so form email delivery remains unverified. Direct email and booking links remain available. Configure the original settings in the intended preview environment before an end-to-end delivery check. GitHub access is read-only, so changes remain on the local branch.

Before production: review the design, supply real project imagery, verify email delivery using the correct account's environment, and recheck performance with production analytics. No production promotion performed.

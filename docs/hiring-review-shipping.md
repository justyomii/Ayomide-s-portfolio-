# Dots review — shipped changes and remaining evidence

16 December 2026. This follows the supplied desktop, case-study and layout review. The cream, burgundy, Instrument Serif / Plus Jakarta Sans identity and preferred yellow-shirt photographs remain.

## Shipped

| Review item | Implementation |
| --- | --- |
| Make the first screen about the job | Name above a direct virtual-assistant headline, short service description, See my work and Download CV. Booking remains in the header and contact section. |
| Reduce hero and use a consistent grid | 1,200px maximum container, 12-column desktop hero, 68px header, smaller 4:5 portrait, 72px maximum desktop headline. At 1440×900 the first case title begins around 754px. |
| Prioritise operations | Paladin’s Hub leads; KD Essence follows as launch coordination, Phoenix as community operations. |
| Remove empty covers | Client cases use compact text layouts, with one case-study link per homepage case. No project placeholder covers are rendered. |
| Make scope and outcomes scannable | Case pages begin with role, date status, what changed, and owned deliverables before the narrative. Missing dates say “Not published”. |
| Explain Phoenix | Responsibilities are described in plain language. Watcher/Keeper titles are contextualised without inventing a title-to-duty mapping. |
| Elevate Gloam | First entry in the experience timeline: Community Operations Manager, October–December 2026, contract, Nigeria. No unprovided scope or metrics added. |
| Remove credibility traps | Removed unverified numerical metrics, stat strip, capacity claim and anonymous draft testimonials. Client work is described qualitatively. |
| Add an EA example honestly | Expandable inbox triage workflow with three fictional messages, approval boundaries and a handoff example. Explicitly labelled as an illustrative portfolio example, not client work or a completed assignment by Ayomide. Example numbers and times remain within that sample. |
| Cut homepage to five sections | Hero → Selected work → Experience & credentials → What I can own → Contact. Removed repeated About text, decorative signature, repeated reply promises, Process, Packages and FAQ from the public homepage. |
| Simplify contact | Email and booking links. The unconfigured contact form is no longer presented; the existing backend remains intact. |
| Mobile reading order | Name/role → intro → work/CV actions → location/hours note → portrait → cases. Buttons stack at 320px; CV stays in the mobile header. |
| Preview indexing and social metadata | Preview meta robots and X-Robots-Tag say noindex/nofollow; preview robots.txt disallows crawling. Canonical and social URLs consistently use ayoadeyi.xyz. Explicit social-image routes replace automatic deployment-host metadata. |

Packages/FAQ have not been moved to a new client-sales page because the engagement offers are not confirmed. Their source content remains available for a later verified client page.

## Verification

- Full production build and TypeScript checking pass. ESLint has no errors; four existing warnings remain in unrelated anniversary/letter files.
- Homepage, all three cases, CV, homepage/Twitter/case sharing images, robots and sitemap return HTTP 200 locally.
- Home layouts inspected at 320, 390, 768, 1024 and 1440px, without horizontal overflow. Lead case also checked at 320px.
- 200% text checked by temporarily doubling the root font size at 320px and 1440px; no document overflow. Test override removed before build. This is text enlargement, not a claim of native browser zoom testing.
- Menu open/close, Escape focus return, sample disclosure and back-to-top checked. Visible tap targets checked at 320px; none below 44×44px. Main section anchor offset accounts for the sticky header.
- Generated social card visually inspected. CV download and recruiter-link destinations retained; no booking or message submitted.
- Deployed preview checked from a fresh unauthenticated HTTP client using its share link: homepage, all cases, CV and social card return 200; meta robots and X-Robots-Tag are noindex/nofollow, robots.txt disallows all crawling, and canonical/social URLs use ayoadeyi.xyz.
- Local production Lighthouse mobile: Performance 96, Accessibility 100, Best practices 100, SEO 100. LCP 2.8s, CLS 0, TBT 0ms. LCP remains above the original 2-second target. Field INP is not measured.
- Reports and screenshots: `artifacts/hiring-review/` (local, untracked).

## Outstanding evidence and launch checks

- Approved redacted Paladin’s tracker and a specific stalled-order example.
- Gloam ownership details, permission and an approved artifact before making it a featured case study.
- Approved KD Essence calendar/checklist/assets and any shareable Phoenix records.
- Confirmed project dates, actual working hours and permissioned references. Until then, the site uses known Gloam dates, WAT location and engagement-specific hours; no invented work metrics.
- Physical iPhone/iOS Safari and native browser zoom testing remain outstanding; no physical device was available in this session.
- The live domain has not been changed. Verify the final domain and social cards again after an authorised production release. The protected preview uses a temporary share link and is not intended for search indexing.

Preview deployment: `dpl_CE3n4PZs6A1g7CjypMTPy25MhSx9` in the isolated `ayomide-quiet-authority-preview` project, Duke’s Team. Source URL: https://ayomide-quiet-authority-preview-cjks3e6ju-duke-s-team.vercel.app.

Deployment cleanup: Vercel CLI's verification command automatically created an automation protection bypass. That newly created bypass was revoked and its removal verified; deployment protection remains enabled. Verification was completed through the temporary share link instead.

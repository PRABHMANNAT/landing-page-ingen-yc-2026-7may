# iNGEN rebuild and verification

18 December 2026 · [Original route audit](site-audit.md) · [Run locally](../README.md)

## Current early access navigation and page updates

- During early access, Book a demo and Join early access both open the waitlist at `/signup`. The standalone walkthrough still exists at `/book-demo`. Published articles keep their URLs. Unpublished pages and article links lead to the waitlist. Missing assets and unknown API endpoints return 404. Run `npm run check:links` with the local server running to check this distinction.
- Both homepages place reading suggestions before the globe form. The recruiter page shows a checkout review, a one-time flow of evidence and an interactive role example. The student page replaces the bug walkthrough with project interview preparation.
- The student feature view at `/features?view=student` has six chapters. The contents index stays in view on wider screens. The hero uses the [University of Melbourne CISSA Codebrew film](https://www.youtube.com/watch?v=skf5tVMvmlc) via YouTube’s privacy-enhanced player. With reduced motion enabled, the poster remains in place until the visitor asks to play. [Photo sources](editorial-photos.md) are listed separately.
- Pricing keeps the audience links visible and shows only recruiter plans. The comparison table has been removed. Seat prices and plan limits are unchanged.

## Earlier rebuild notes

The final design follows the request to preserve the original sections and controls, including the globe, the audience switch and the five previews for each audience. The later request for translucent glass and brand logos supersedes the earlier paper-only treatment and text-only list. No brand is presented as a customer or a working integration.

- The recruiter view at `/` and FORGE at `/students` share a glass header, hero prompt, integration strip, product tour, globe signup, FAQ and footer. The URL selects the audience. The student prompt opens the roadmap guide. The recruiter prompt opens the local sample on `/demo`.
- The marquee contains 12 local brand marks. One masked track carries a second, accessibility-hidden copy. Hover or keyboard focus pauses the track. Reduced motion and disabled scripting show a static list. Asset credits are in `public/brands/icons-credits.json`.
- Ten product views use real HTML and sample content. A brief, ranked results, evidence, interview questions and dashboard show recruiter tasks. The student workspace shows a roadmap, job discovery, proof profile, interview prep and collections. Keyboard tabs switch previews on wide screens. Narrower layouts expose every example in reading order.
- The early access section has a glass panel, an interactive canvas globe with scroll and drag rotation and a fallback image. It loads near the viewport, stops animating offscreen and respects reduced motion. Signup receipts use the stored position, including on a duplicate submission.
- The mobile menu uses a modal dialog with focus containment, Escape and scroll lock. Header motion is isolated from section reveals. FAQ content remains visible without scripting. The booking fallback includes a two-minute silent sample walkthrough and an email action.
- The scripted role search, draggable comparison and four-step walkthrough live on `/demo` alongside the original workspace preview. This keeps the homepage search and tour intact. The practice controls and all four recruiter pricing options remain. The plan switch changes the paid prices and the free plan has no billing line.
- Added About, Changelog, Students and a Resources hub. Thin links redirect to fuller destinations. The pricing strip lists tasks instead of unverified customers. Titles, descriptions and share images are route-specific. The site uses early access language throughout.
- Next.js App Router, React and Tailwind remain. Local Hanken Grotesk and JetBrains Mono, charcoal glass, pearl surfaces and coral actions carry through the two audiences. The two abstract glass backgrounds are generated decorative art. Product examples are illustrative. No customer photographs or endorsements were supplied. The voice describes the work someone can check, with sample data identified explicitly.

## Outstanding content

`SHOW_UNVERIFIED` defaults to false. The first four placeholders below contain no data. Enabling the flag alone will not publish any claims.

| File | TODO(prabh) | Required input |
| --- | --- | --- |
| `app/about/page.tsx` | real data | Approved founder note |
| `app/about/page.tsx` | real data | Team names, roles and approved profiles |
| `components/ToolMarquee.tsx` | real data | Confirm each shipped integration before changing its status |
| `components/pricing/TrustBar.tsx` | real data | Real pilots or customers and written logo permission |
| `app/trust/page.tsx` | confirm with legal | Confirm retention periods, consent and dispute handling across jurisdictions. This review is independent of the feature flag. |

## Landing page follow-up

Both landing pages now explain each tour step with an example. A library search simulation shows how a late reply can overwrite the current result. A second section offers three interview questions. Recruiters get evaluation guidance and students get sample answers. The globe follows scroll or drag and stops at rest. Signup badges, pulsing markers and the pause control have been removed. Both FAQs include additional reading and support links. The footer has curved top corners and larger touch targets.

The production build passed. The link checker verified 40 URLs, 236 fragments and 38 share images. Headless Chrome checked the two pages at 360, 390, 768, 954, 1024, 1215, 1440 and 1920 pixels. No page overflow, browser errors or automated axe violations were reported. Replay, keyboard question navigation, dragging, reduced motion and no-script access to the questions and answers were checked. No live signup or provider delivery was tested.

| Review at 1215 × 686 | Recruiters | Students |
| --- | --- | --- |
| Project walkthrough | [Review a claim](review/recruiter-sample1215.jpg) | [Show the fix](review/student-sample1215.jpg) |
| Interview | [Review prompts](review/recruiter-talk1215.jpg) | [Practise answers](review/student-talk1215.jpg) |
| Early access | [Recruiter signup](review/recruiter-globe1215.jpg) | [FORGE signup](review/student-globe1215.jpg) |
| FAQ | [Hiring resources](review/recruiter-faq1215.jpg) | [Student resources](review/student-faq1215.jpg) |
| Footer | [Recruiter links](review/recruiter-end1215.jpg) | [Student links](review/student-end1215.jpg) |

## Original rebuild checks

- The production build prerendered 53 pages. TypeScript and `npm run check:links` passed. The crawler checked 39 URLs, 229 fragments and 38 share images. It checks local links and metadata. External services need separate testing.
- Headless Chrome tested 18 routes at 360, 390, 768, 1024, 1440 and 1920 CSS pixels with no horizontal page overflow or console errors. Both landing pages were also reviewed at the annotated 954 × 686 size. Both tracks loaded all logo assets.
- The browser test exercised the mobile menu and Escape, audience routing, billing switch, arrow-key tabs, FAQ re-entry, evidence citations and keyboard divider. With JavaScript disabled it found all six answers and five previews at 360px. Reduced motion showed the static comparison.
- A separate test SQLite database verified a first signup and a duplicate with the same position. No real signup or email was sent. The local production preview uses a separate `.waitlist.sqlite`. Live Google login, hosted Redis, notification delivery and live scheduling remain untested without provider settings. The [README](../README.md) lists the configuration.
- Next reports 120 kB first-load JS on each landing page, including 103 kB of shared framework code. The dedicated demo page chunk is 7,490 bytes gzipped. Its 147 kB first load includes shared dependencies. The globe drawing code and coordinates load on demand.

## Earlier mobile measurements before the landing page follow-up

Lighthouse on localhost, simulated mobile settings in Chrome. The first run preceded the final contrast, logo loading and globe rendering changes. The second run used the final production build.

| Route and run | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Recruiters, first | 66 | 100 | 100 | 100 | 2.36 s | 0.00087 | 5,300 ms |
| Students, first | 68 | 100 | 100 | 100 | 2.36 s | 0.00013 | 3,190 ms |
| Recruiters, final | 66 | 100 | 100 | 100 | 2.43 s | 0.00087 | 3,642 ms |
| Students, final | 67 | 100 | 100 | 100 | 2.42 s | 0 | 3,370 ms |

Accessibility, best practices, SEO and layout stability met the requested thresholds in these tests. Performance and LCP missed the targets of 90 and under two seconds. The system reached full CPU utilization during testing. Lighthouse attributed the longest main-thread tasks to an unknown source. Style and layout accounted for another 1.7 seconds on each page. The measurements cannot isolate how much time belongs to machine load. A separate performance pass should profile rendering on a quiet test machine and a physical midrange Android phone before release.

A separate browser test used 4× CPU throttling, 150 ms latency and approximately 1.6 Mbps download bandwidth. It exercised menu open and close, globe pause and play, and FAQ expansion. The slowest recorded event was 872 ms on the recruiter page and 240 ms on Students. The previous run measured 192 ms and 832 ms respectively. These are synthetic samples. They did not establish the requested sub-150 ms field INP or sustained 60 fps. Under that test, final LCP was 6.14 s and 4.41 s respectively, with CLS under 0.005 on both.

The [visual checker log](design-review.md) records the remaining automated layout and copy findings, including rules that conflict with keeping the requested motion and navigation.

## Original review before the follow-up

Captured in Chrome at 954 × 686 CSS pixels. The animated marquee and globe are shown at a single moment.

| Area | Recruiter page | Student page |
| --- | --- | --- |
| Product previews | [Role intake](review/tourhire954.jpg) | [Learning roadmap](review/tourstudents954.jpg) |
| Globe and signup | [Recruiter signup](review/joinhire954.jpg) | [FORGE signup](review/joinstudents954.jpg) |

[Shared integration strip on the student page](review/stripstudents954.jpg)

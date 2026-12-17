# Design review for the recruiter homepage

GATE: OPEN 85 (rounds used up)

No waivers.

The style checker applies a full-screen layout and motion rubric. We retained the requested marquee, scroll reveals, audience controls, sample windows and FAQ disclosures. Its checklist also flags text alignment, spacing and how sections meet the viewport. These are open findings. See the [browser results](rebuild-report.md) for independent overflow, interaction and Lighthouse tests.

## Copy warnings

- the card title "What does a verified claim mean?" names no product, part, place or section (4 card titles like it) (and 3 more like it: "What if someone’s work i", "Can I correct a report?", "How do I get early acces") FAQ headings preserve the questions people ask.
- "Role brief guide" does not start with a verb (book, buy, try, start, get, see...) (and 3 more like it: "Continue with Google", "Continue with Email", "Cookie settings") Guide names identify their destinations and distinguish them from the live preview.
- 3 labels for one target /signup: "Join early access", "Join early access ↗", "Open signup" The public signup action is Join early access. The arrow and secondary signup link identify the destination in different contexts.
- the main action "Join early access" does not read word for word the same in the closing section The public signup action is Join early access. The arrow and secondary signup link identify the destination in different contexts.
- 1 section over 90 words a screen outside the UI mocks ("Your questions, answered" 175); 73 words a screen across the page (396 words in 5.4 screens): a tech page says it in about 80 or fewer All six answers remain available in the document for no-script access. The enhanced accordion shows one at a time.
- default-cast names: Maya The sample workspace identifies the fictional example. This is not a customer endorsement.

## Open findings

Check | Widths | Target | Observation
---|---|---|---
cut-text | 1440 | div.track-mask.branded > div.track > ul:nth-of-type(1) > li:nth-of-type(3) "Glassdoor" | cut 89px at the left by the overflow of div#content > main > section.tools.tools-main > div.track-mask.branded
scroll-reveal | 1440, 390 | div#content > main > section.tools.tools-main > h2 "The tools your team uses." | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | main > section.waitlist > div.orbit-panel > div.invite "iNGEN Join early access Start with a rol" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.waitlist > div.orbit-panel > div.world > div.world-text "Join early access ↗" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.section > div.wrap.split > div.questions > div.question:nth-of-type(1) "Who is iNGEN for? Founders and hiring te" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.section > div.wrap.split > div.questions > div.question:nth-of-type(2) "What does a verified claim mean?" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.section > div.wrap.split > div.questions > div.question:nth-of-type(3) "What if someone’s work is private?" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.section > div.wrap.split > div.questions > div.question:nth-of-type(4) "Who makes the hiring decision?" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.section > div.wrap.split > div.questions > div.question:nth-of-type(5) "Can I correct a report?" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 1440, 390 | section.section > div.wrap.split > div.questions > div.question:nth-of-type(6) "How do I get early access?" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
no-visual | 1440, 390 | div#content > main > section.tools.tools-main "The tools your team uses." | no picture, effect or mock in this section; a feature section needs a visual
button-styles | 1440, 390 | (one screen) | 3 button styles on one screen: round, outline #ffffff ("Continue with Google"); pill, outline #ffffff ("Join early access ↗"); pill, outline #ffc97c ("Open signup"); the odd one out: "Open signup"
button-styles | 1440, 390 | (the page) | 8 button styles on the page: pill, fill gradient, outline #ff9e79 x3 ("Join early access"); pill, fill gradient, outline #ffffff x1 ("Book a demo"); pill, fill #18181a, outline #18181a x1 ("Role brief guide"); pill, outline #c9c9cf x1 ("Book a demo"); pill, outline #ffffff x1 ("Join early access ↗"); round, outline #ffffff x2 ("Continue with Google"); pill, outline #ffc97c x1 ("Open signup"); soft, outline #e5e7eb x1 ("Cookie settings")
same-action | 1440, 390 | header.mast.dark > div.wrap.bar > div.actions > a.btn.primary "Join early access" | "Join early access" appears 3 times in different looks: pill, fill gradient, outline #ff9e79 and pill, outline #ffffff
same-action | 1440, 390 | section.landing > div.hero-content > div.hero-buttons > a.btn.glass "Book a demo" | "Book a demo" appears 3 times in different looks: pill, fill gradient, outline #ffffff and pill, outline #c9c9cf
copy-fact | 1440 | main > section.landing > div.hero-content > h1 "Proof-firsthiring." | the first screen holds no number, price, date, place, platform or genre
copy-headings | 1440 | article#panel-0 > div.chapter > h3 "Define the role together." | "Define the role together." names no product, part, place or section (2 headings like it; at most one brand line per page) (and 1 more like it: "Join early access")
heading-scale | 1440 | section.tour > div.wrap > div.tour-intro > h2 "From role brief to hiring decision." | h2 headings in 4 sizes, 53.3px ("Join early access") to 75.6px (x1.42)
off-grid | 1440 | div.mx-auto.px-6 > div.mt-4.flex > nav.flex.flex-wrap > a.inline-flex.min-h-9:nth-of-type(1) "Privacy Policy" | left edge at 745.5px, 9.5px off a common edge of its section at 736px (5 elements); 1 more in this section off the grid too (a.inline-flex.min-h-9:nth-of-type(4) at 1077.5px)
moment-none | 1440 | (the page) | a software page (--type) deals no moment: every kind carries one, two on a long page (moments.md)
hidden-content | 1440 | div#a1 > div > p "The cited work supports that specific cl" | with reduced motion asked for 5 lines stay hidden on screen 5, 0.7 s after it was scrolled to (visibility hidden): "Ask for a redacted s", "Your team does. Aris", "Yes. Email contact@i": the page shows it only when a script reveals it
section-height | 1440 | div#content > main > section.tools.tools-main "The tools your team uses.Integrations co" | the section is 383px tall (0.4 screens), 517px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
section-height | 1440 | footer.relative.overflow-hidden "PlatformDashboardAristotleSherlockInterv" | the section starts at 4120px, 380px above the screen grid (5 x 900px): sections start on whole screens (SR-2)
one-section | 1440 | div.mx-auto.px-6 > div.grid.grid-cols-2 > div:nth-of-type(1) > h2.label-mono.mb-4 "Platform" | the screen at scroll 3600px (stride 4) shows 380px of section 6 and the heading of section 6 whole and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
one-section | 1440 | section.section > div.wrap.split > div:nth-of-type(1) > h2 "Your questions, answered" | the screen at scroll 2700px (stride 3) shows 365px of section 5 and the heading of section 5 whole and the content of 2 sections, over 24px each beside section 4: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
one-section | 1440 | div#content > main > section.tools.tools-main > h2 "The tools your team uses." | the screen at scroll 900px (stride 1) shows 283px of section 2 and the heading of section 2 whole and the content of 2 sections, over 24px each beside section 3: a screen shows one section (another may peek 8px, 24px WARN) (and 3 more like it: scroll 1800px, scroll 2509px, scroll 3235px) (SR-4)
one-heading | 1440 | div.mx-auto.px-6 > div.grid.grid-cols-2 > div:nth-of-type(2) > h2.label-mono.mb-4 "Resources" | the section holds 4 h2 headings: one per section, first in its .wrap (SR-5)
one-heading | 1440 | section.tour > div.wrap > div.tour-intro > h2 "From role brief to hiring decision." | headings of two sections show whole on one screen at 6 of 82 scroll positions (7.3%; at scroll 700, 750, 800, 850px), here with "The tools your team uses.": at most 3% on a desktop (SR-5)
container-edges | 1440 | div#content > main > section.landing "Early access Aristotle + SherlockProof-f" | the content of section 1 runs 180px from the left and 180px from the right (read from its outermost blocks: no .wrap): the page's container starts at 100px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)
container-edges | 1440 | div#content > main > section.waitlist "Join early access ↗iNGENJoin early acces" | the content of section 4 runs 58px from the left and 58px from the right (read from its outermost blocks: no .wrap): the page's container starts at 100px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (and 3 more like it: "PlatformDashboardAristot", "Frequently asked questio", "iNGENFeaturesPricingFor ") (SR-6)
container-edges | 1440 | button.privacy-trigger "Cookie preferences" | a &lt;button> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
container-edges | 1440 | a.skip "Skip to content" | a &lt;a> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (and 7 more like it: "iNGENFeaturesPricingFor ", "Early access Aristotle +", "PlatformDashboardAristot") (SR-6)
container-edges | 1440 | div.mx-auto.px-6 > div.grid.grid-cols-2 > div:nth-of-type(4) > h2.label-mono.mb-4 "Get Started" | the h2 starts 1002px right of the container's left: every h1 and h2 starts on it, 2px either way (SR-6)
container-edges | 1440 | article#panel-0 > div.chapter > div.chapter-label > span "/" | 1 text block starts on a left line at x 939, 839px from the container's left: text starts on the container's left, or on one split line (x 627, 732, 837) (and 13 more like it: x 847, "Join early access", "Security & Legal") (SR-6)
container-edges | 1440 | div#content > main > section.tools.tools-main > h2 "The tools your team uses." | "The tools your team uses." is set centred across 1440px, over half the 1240px container: text that wide is set left (and 1 more like it: "From role brief to hirin") (SR-6)
container-edges | 1440 | section.landing > div.hero-content > div.prompt > form.glass "Aristotle Hiring agent" | a box over half the container wide runs 395-1045px, not on the container's lines at 180-1260px (and 2 more like it: "Role intakeCandidate sea", "PlatformDashboardAristot") (SR-6)
row-lines | 1440 | main > section.tools.tools-main > div.track-mask.branded > div.track "LinkedInGitHubGlassdoorIndeedWellfoundLe" | a row of 2 items: its first item starts at -155px, the container's left line at 100px; its last item ends at 4512px, the container's right line at 1340px (2px either way) (SR-7)
row-lines | 1440 | footer.relative.overflow-hidden > div.mx-auto.px-6 > div.grid.grid-cols-2 "PlatformDashboardAristotleSherlockInterv" | a row of 4 items: its first item starts at 84px, the container's left line at 60px; its last item ends at 1356px, the container's right line at 1380px (2px either way) (SR-7)
row-lines | 1440 | div#content > main > section.tools.tools-main > div.track-mask.branded "LinkedInGitHubGlassdoorIndeedWellfoundLe" | a clipped carousel: 1 item cut at rest (SR-7)
row-lines | 1440 | section.tools.tools-main > div.track-mask.branded > div.track > ul:nth-of-type(1) "LinkedInGitHubGlassdoorIndeedWellfoundLe" | a row item is cut by a frame round it: 1240 x 60px of its 2334 x 60px shows (SR-7)
split-pair | 1440 | div#content > main > section.waitlist > div.orbit-panel "Join early access ↗iNGENJoin early acces" | the two columns of the split start 406px apart at the top: a split's columns are top-aligned, 8px either way (SR-8)
split-pair | 1440 | article#panel-0 "AristotleRole briefEngineeringFounding F" | the two columns of the split start 88px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8)
nav | 390 | header.mast.dark > div.wrap.bar > div.audience > button:nth-of-type(1) "For Recruiters" | "For Recruiters" sits outside the nav bar header.mast.dark > div.wrap.bar (12-378px)
nav | 390 | header.mast.dark > div.wrap.bar > div.audience > button:nth-of-type(2) "For Students" | "For Students" sits outside the nav bar header.mast.dark > div.wrap.bar (12-378px)
scroll-reveal | 390 | article#panel-0 "Aristotle Role brief Engineering Foundin" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 390 | article#panel-1 "Aristotle Candidate search Candidate sho" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 390 | article#panel-2 "Sherlock Proof scan 92% Source coverage " | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 390 | article#panel-3 "Sherlock Interview pack Technical screen" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
scroll-reveal | 390 | article#panel-4 "iNGEN Dashboard Hiring pipeline $16.4K B" | starts an animation (0.6 s) the moment it is scrolled into view (an IntersectionObserver)
heading-scale | 390 | article#panel-0 > div.chapter > h3 "Define the role together." | an h3 at 32px, as large as the smallest h2 (31px) or larger (and 2 more like it: "See why a candidate fits", "Check each claim at its ")
heading-scale | 390 | section.section > div.wrap.split > div:nth-of-type(1) > h2 "Your questions, answered" | h2 headings in 4 sizes, 31px ("Join early access") to 42px (x1.35)
off-grid | 390 | article#panel-4 > div.chapter > div.chapter-label > span "/" | left edge at 123.5px, 17.5px off a common edge of its section at 106px (4 elements)
off-grid | 390 | div.mx-auto.px-6 > div.grid.grid-cols-2 > div:nth-of-type(1) > h2.label-mono.mb-4 "PLATFORM" | left edge at 24px, 6px off the page margin at 18px (41 elements, like div.question:nth-of-type(6)); 11 more in this section off the grid too (li:nth-of-type(1) at 24px, li:nth-of-type(2) at 24px, li:nth-of-type(3) at 24px, li:nth-of-type(4) at 24px, ...)
section-gaps | 390 | div#content > main > section.tools.tools-main / div#content > main > section.tour | 132px between these sections, +74% against the median 76px
hero-fill | 896 | div#content > main > section.tools.tools-main "The tools your team uses." | the next section shows on the first screen: it starts at 785px on a 800px screen (the hero ends at 785px) (also at 768)
bleed-one-side | 1440, 390 | section.tools.tools-main ul "LinkedInGitHubGlassdoorIndeedWel" | runs from x 2071.9 out to the right viewport edge; the left side stays at 100
edge-left | 1440 | section.tour h3 "Define the role together." | starts at x 847; the lines are 100 and the column starts
edge-left | 1440 | section.tour p "Turn a hiring manager’s notes in" | starts at x 847; the lines are 100 and the column starts
spill | 1440 | section.section div "Frequently asked questionsYour q" | x 80 to 599.3, the page runs 100 to 1340
spill | 1440 | section.section h2 "Your questions, answered" | x 80 to 599.3, the page runs 100 to 1340
spill | 1440 | section.section p "Learn how Aristotle and Sherlock" | x 80 to 599.3, the page runs 100 to 1340
spill | 1440 | section.section div.questions "Who is iNGEN for?Founders and hi" | x 732 to 1360, the page runs 100 to 1340
edge-left | 1440 | section.section h3 "Who is iNGEN for?" | starts at x 757; the lines are 100 and the column starts
edge-left | 1440, 390 | section.section p "Founders and hiring teams can re" | starts at x 757; the lines are 100 and the column starts
edge-left | 1440 | section.section h3 "What does a verified claim mean?" | starts at x 757; the lines are 100 and the column starts
edge-left | 1440 | section.section h3 "What if someone’s work is privat" | starts at x 757; the lines are 100 and the column starts
edge-left | 1440 | section.section h3 "Who makes the hiring decision?" | starts at x 757; the lines are 100 and the column starts
edge-left | 1440 | section.section h3 "Can I correct a report?" | starts at x 757; the lines are 100 and the column starts
edge-left | 1440 | section.section h3 "How do I get early access?" | starts at x 757; the lines are 100 and the column starts
spill | 1440 | footer.relative.overflow-hidden div "PlatformDashboardAristotleSherlo" | x 84 to 378, the page runs 100 to 1340
edge-left | 1440, 390 | footer.relative.overflow-hidden div "ResourcesDocsPricingHiring playb" | starts at x 410; the lines are 100 and the column starts
edge-left | 1440, 390 | footer.relative.overflow-hidden div "Security & LegalTrust CenterAI A" | starts at x 736; the lines are 100 and the column starts
spill | 1440 | footer.relative.overflow-hidden div "Get StartedJoin early accessLog " | x 1062 to 1356, the page runs 100 to 1340
screen-short | 1440, 390 | section.tools.tools-main section.tools.tools-main "The tools your team uses.Integra" | 383px tall; one screen under the nav is 900px
screen-height | 1440, 390 | section.tools.tools-main section.tools.tools-main "The tools your team uses.Integra" | 383px, 0.43 screens; a section is exactly one or two (--h)
neighbour | 1440, 390 | section.tools.tools-main section.tools.tools-main "The tools your team uses.Integra" | framed, 153px of section.tour section.tour "iNGEN for recruitersFrom role br" shows
screen-height | 1440, 390 | section.tour section.tour "iNGEN for recruitersFrom role br" | 1227px, 1.36 screens; a section is exactly one or two (--h)
screen-short | 1440 | section.waitlist section.waitlist "Join early access ↗iNGENJoin ear" | 725px tall; one screen under the nav is 900px
screen-height | 1440 | section.waitlist section.waitlist "Join early access ↗iNGENJoin ear" | 725px, 0.81 screens; a section is exactly one or two (--h)
neighbour | 1440 | section.waitlist section.waitlist "Join early access ↗iNGENJoin ear" | framed, 30px of section.section section.section "Frequently asked questionsYour q" shows
screen-short | 1440 | section.section section.section "Frequently asked questionsYour q" | 885px tall; one screen under the nav is 900px
screen-height | 1440 | section.section section.section "Frequently asked questionsYour q" | 885px, 0.98 screens; a section is exactly one or two (--h)
neighbour | 1440 | section.section section.section "Frequently asked questionsYour q" | framed, 15px of the footer shows
edge-left | 390 | footer.relative.overflow-hidden div "PlatformDashboardAristotleSherlo" | starts at x 24; the lines are 18 and the column starts
edge-left | 390 | footer.relative.overflow-hidden div "Get StartedJoin early accessLog " | starts at x 211; the lines are 18 and the column starts

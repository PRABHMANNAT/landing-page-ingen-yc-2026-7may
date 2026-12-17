# iNGEN site audit

Software for recruiters and students. Primary action is joining early access.

Baseline ed53851 on main. Next.js 15.5.29 App Router, React 18, TypeScript, Tailwind 3 and global CSS. Motion and Framer Motion 11 are installed alongside Three.js. Preserve Next.js and the API. Prefer native CSS and browser APIs to more animation dependencies.

Counted 42 HTTP 200 pages on localhost before edits, using server-rendered main text including controls and initially hidden text. Excludes sticky navigation, footers, SVG, scripts, styles, noscript, iframe contents and client-only state. Unicode letter/number runs with internal hyphens or apostrophes count as words. This measures initial HTML, not every tab. Merge means redirect to /resources unless noted.

Route | Purpose | Words | Decision
---|---|---:|---
/ | Recruiter and student entry | 345 | keep
/features | Workspace overview | 868 | keep
/pricing | Recruiter plans | 733 | keep
/book-demo | Meeting request | 39 | keep
/demo | Interactive preview | 22 | keep
/signup | Waitlist | 81 | keep
/login | Invite help | 93 | noindex
/privacy | Privacy policy | 802 | keep
/terms | Terms of service | 1470 | keep
/cookies | Storage choices | 520 | keep
/refunds | Refund policy | 166 | keep
/accessibility | Accessibility statement | 136 | keep
/trust | Data and oversight | 587 | keep
/resources/dashboard | Recruiter dashboard guide | 160 | keep
/resources/aristotle | Brief writing guide | 149 | keep
/resources/sherlock | Evidence review guide | 147 | keep
/resources/interviews | Interview planning | 129 | keep
/resources/settings | Workspace administration | 137 | keep
/resources/docs | Getting started | 1011 | keep
/resources/hiring-playbook | Role rubric | 70 | merge
/resources/proof-scoring | Evidence criteria | 70 | merge
/resources/partners | Partnership contact | 55 | merge
/resources/help | Support | 300 | keep
/resources/about | Company background | 65 | merge into /about
/resources/blog | Reading list | 67 | merge
/resources/media | Media assets | 56 | merge
/resources/press | Press contact | 49 | merge
/resources/ai-audit | AI review and escalation | 185 | keep
/resources/status | Incident contact | 69 | merge
/resources/roadmap | Learning plan | 393 | keep
/resources/jobs | Job matching | 341 | keep
/resources/profile | Work samples | 353 | keep
/resources/collections | Saved applications | 323 | keep
/resources/extension | Extension enquiries | 342 | keep
/resources/roadmap-library | Practice projects | 288 | keep
/resources/sample-profiles | Profile examples | 315 | keep
/resources/interview-prep | Student interviews | 286 | keep
/resources/student-access | Student waitlist | 278 | keep
/resources/ambassadors | Campus outreach | 292 | keep
/resources/referrals | Referrals | 300 | keep
/resources/community | Community requests | 291 | keep
/resources/study-guides | Study habits | 327 | keep

New routes planned for /students, /about, /changelog and /resources. The old /resources/[slug] pattern expands to the 29 paths listed above. Other endpoints are POST /api/waitlist, /sitemap.xml, /robots.txt, /icon.svg and the 404 fallback.

## Findings and plan

- The FAQ starts at zero opacity. The student workflow reuses recruiter labels. A stored audience changes page context and mobile navigation omits links. Reserve the header height, replace the switch with links and use native modal focus management.
- Booking lacks a bundled video. The mail endpoint has no durable duplicate check or position. Use a local product walkthrough and real storage before showing a number.
- Remove unsupported customer, integration and security claims. Keep published plan amounts and distinguish early access from checkout.
- Use paper and ink for legible working documents, coral for action, Hanken Grotesk, JetBrains Mono and Newsreader italic. The hero pairs a short recruiter invitation with a working evidence file.
- Contrast vague claims with cited work in a draggable comparison. Follow one sample through a pinned four-step review, then explain agents, data handling, FORGE, pricing, FAQ and access.
- Separate the audience pages, add company history from Git and preserve substantive guides. Ship independent motion commits, then test the production build, links, keyboard, reduced motion, no-script content, mobile Lighthouse and six viewport widths.

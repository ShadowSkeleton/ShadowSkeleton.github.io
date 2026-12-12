# Portfolio redesign QA

## Current revision: résumé order and fully visible projects

- Restored About Me → Education → Experience → Projects in both page content and navigation. Skills, certifications, hobbies, and contact follow unchanged.
- Removed project disclosures. All six projects show their summaries, 21 achievement bullets, technology tags, and existing links without an expansion click. Browser text matched all 21 source bullets exactly.
- Preserved the approved monochrome palette, restrained colored details, authentic color portrait, separate playful hobbies layout, and light/dark themes. Refined spacing between the expanded project summaries, achievements, and footers using the three requested design/output skills.
- Verified desktop light appearance, mobile dark at 390px and 320px, zero horizontal overflow, direct Projects anchor loading, matching active navigation, and theme persistence. Restored the default browser viewport and light theme afterward.
- Build, ESLint, all 3 translation tests, and whitespace checks passed. Production Lighthouse: performance 94, accessibility 100, best practices 100, SEO 100. The separate experimental agentic-browsing category scored 67. Report: `/private/tmp/portfolio-resume-order-lighthouse.json`.
- Visual evidence: `portfolio-projects-expanded-desktop.png` and `portfolio-projects-expanded-mobile.png` in `/Users/jingrui_feng/.codex/visualizations/2026/09/14/01a0a1a5-3a27-7063-8161-611be0bd0ac2/`.
- No deployment, commit, or remote push performed. Older ordering and disclosure descriptions below are historical, not the current implementation.

## Previous revision: monochrome with a more playful personal section

The user's latest brief supersedes the earlier copper palette and strict single-column hobbies layout below. Current result: passed for the requested visual and interaction changes.

- Foundation: neutral grayscale in both themes. Identity mark, buttons, links, focus rings, and surfaces are black/white/gray. Copper and ochre tokens were removed. Small sage/rose icon details and original brand/photo colors remain.
- Composition: 12-track personal grid with a 7/5 coffee/photo pairing, offset framed photo collage, then a 5/7 gaming/technology pairing. Four interests produce exactly four occupied regions. The professional reading layout remains distinct and unchanged.
- Interaction: technology categories are real buttons with pressed states, keyboard activation, a shared description target, and a polite live announcement. All four original descriptions remain available. Coffee controls, equipment, photographs, original image-viewer navigation, and external links are retained.
- Responsive: tested widths 320, 390, 768, 1024, and 1440 with no horizontal overflow. At 320, selector targets are 116 × 76px. Below 1024, main interest panels stack; below 768, photo rotations are removed, equipment uses readable stacked rows, and the technology selector uses two columns.
- Visual review: inspected dark and light collage, game logos, and technology states. Original portrait remains color. Text uses the existing native font and readable hierarchy. Gallery captions identify real photos rather than decorative labels. Subtle transforms provide interaction feedback and honor reduced motion.
- Regression checks: all main-link destinations match the prior revision. No broken images or browser error logs were observed. Photo viewer next/Escape/focus-return and coffee Espresso state were verified. The original professional data files were not changed.
- Checks: build, ESLint, 3 translation tests, and diff whitespace checks passed. Production Lighthouse: performance 93, accessibility 100, best practices 100, SEO 100; CLS 0. Mobile simulated LCP was 2.9s, above the aspirational 2.5s target. Report: `/private/tmp/portfolio-monochrome-lighthouse.json`. Lighthouse's separate experimental agentic-browsing category was 67; no claim of a perfect audit across every category is intended.
- Evidence directory: `/Users/jingrui_feng/.codex/visualizations/2026/09/14/01a0a1a5-3a27-7063-8161-611be0bd0ac2/`. Current files: `portfolio-hobbies-monochrome-dark.png`, `portfolio-hobbies-shelf-light.png`, `portfolio-technology-mobile-monochrome.png`.
- Skill application: targeted redesign, variance 7 / motion 4 / density 3; native CSS and Phosphor Light as an Apple-inspired web aesthetic, not an official Apple framework. Existing authentic assets and user-requested content preservation take precedence over generating replacements or rewriting unrelated copy.

## Earlier single-column iteration (historical)

Final result: passed for the adapted brief. Not a pixel-for-pixel reproduction of the concept.

## Reference and evidence

- Source: `/Users/jingrui_feng/.codex/generated_images/01a0a1a5-3a27-7063-8161-611be0bd0ac2/exec-d2c2bd02-58aa-437b-8295-2255f9f6356b.png` (1488 × 1056 raster concept).
- Implementation: `http://127.0.0.1:5173/#hero`.
- Final desktop: `/Users/jingrui_feng/.codex/visualizations/2026/09/14/01a0a1a5-3a27-7063-8161-611be0bd0ac2/portfolio-desktop-dark.png`.
- Project detail region: `/Users/jingrui_feng/.codex/visualizations/2026/09/14/01a0a1a5-3a27-7063-8161-611be0bd0ac2/portfolio-projects-dark.png`.
- Mobile: `/Users/jingrui_feng/.codex/visualizations/2026/09/14/01a0a1a5-3a27-7063-8161-611be0bd0ac2/portfolio-mobile-dark.png`.
- Desktop captured at 1440 × 1000 CSS pixels, devicePixelRatio 1. Mobile captured at 390 × 844. Browser chrome excluded. Reference has no declared CSS viewport; compare art direction and component hierarchy at similar scale, not exact pixel distances. Source and implementation were emitted together for the final comparison, after lazy content loaded and entrance animation completed.

## Intentional adaptations

The latest user brief overrides the reference's two-column professional layout. Projects, biography, education, experience, skills, certifications, and personal interests use one reading column. The desktop hero pairs introduction and portrait; it stacks below 768px. Projects follow the introduction, with full achievements available through native disclosures. Navigation follows the rendered section order.

The authentic color portrait replaces the generated likeness in the concept. Its studio background and asymmetric crop remain visible rather than compositing a synthetic face or background. Original school, technology, and gaming assets remain intact. The identity mark is copper; functional controls are monochrome, with restrained colored category icons. Light mode is an additional state not supplied in the concept.

## Findings and iterations

1. P2 — Initial project panels were heavier than the reference's editorial rows. Removed panel backgrounds, bezels, and excess padding; retained dividers and colored icons. Inspected both collapsed and expanded rows afterward.
2. P2 — Three equipment columns cramped labels at 320px. Mobile equipment now uses stacked icon-and-label rows. Verified a single 242px content track at 320px, with no document overflow.
3. P2 — The shortened desktop portrait crop left too little headroom. Changed desktop object positioning to 18%; final recapture shows clear space above the hair while preserving the original face and color.
4. P2 — Earlier section order delayed selected work. Moved projects immediately after the hero, updated navigation, and replaced numbered eyebrow labels with plain language. Verified the Projects anchor lands 108px below the top and updates the active navigation state.

No unresolved P0/P1/P2 findings in the checked states.

## Required fidelity surfaces

- Typography: native system sans, restrained weights, tight display tracking, readable paragraph leading. Large name, section headings, metadata, and controls have distinct hierarchy. Long experience and project titles wrap without clipping. No decorative display font or synthesized logo lettering from the concept was imported.
- Layout: 900px reading column and wider portrait introduction. Neutral dividers separate professional records; a distinct tinted, generously spaced personal section follows certifications. Content grids remain single-column on desktop and mobile. Photo thumbnails and desktop equipment are small grouped media collections, not parallel reading sections.
- Color: charcoal, off-white, and neutral gray surfaces; monochrome primary buttons. Copper, sage, rose, and ochre provide restrained icon accents. Main dark text contrast is 16.13:1; secondary text is 7.23:1 on the dark surface and 5.28:1 on the light page. Existing brand colors and authentic photography are preserved.
- Imagery: original 800 × 1200 optimized color portrait, real photographs, and existing school/technology/game logos. No broken images in the checked loaded page. Thumbnails crop for a consistent gallery; the dialog displays the complete photograph.
- Copy: all 75 rendered project/experience field and achievement strings verified against local data, with none missing. Internal experience record keys are not display copy. Original main links remain unchanged. Only section labels, disclosure labels, and one light coffee aside were added or adjusted; new strings have Chinese catalog entries.

## Interaction and responsive checks

- Widths 320, 390, 768, and 1440: no horizontal document overflow. At 320px, no visible main-content element extends beyond the viewport.
- Dark and light appearances inspected; dark preference survives reload.
- Mobile menu opens, closes with Escape, returns focus to its button, and closes after navigation.
- Projects navigation updates its active state and respects sticky-toolbar offset.
- Project disclosure opens with pointer and closes with Enter; complete bullet content is available. Each disclosure has a project-specific accessible name.
- Pour-over and Espresso update pressed state, descriptions, and equipment.
- Photo viewer opens, advances to the next image, closes with Escape, restores focus to its original thumbnail, and restores body scrolling.
- Existing reduced-motion and reduced-transparency rules retained. No new mandatory animation introduced.
- No browser warning/error logs in the inspected session.
- Build, ESLint, translation tests (3/3), and whitespace diff checks pass. Existing Browserslist freshness warning is non-blocking.

## Remaining coverage limits

Browser checks used the Codex in-app browser, not a physical mobile device or a full Safari/Firefox/VoiceOver matrix. External destinations were preserved and inspected as links, not submitted or modified. No deployment or remote branch push performed.

## Implementation checklist

- [x] Adapt the selected grayscale direction to the user's one-column preference.
- [x] Keep professional and personal content separate.
- [x] Preserve authentic color portrait, content, and existing features.
- [x] Verify responsive layouts, themes, disclosures, menu, and photo viewer.
- [x] Capture post-fix visual evidence and restore the browser's default viewport.

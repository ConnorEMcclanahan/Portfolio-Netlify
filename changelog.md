# Changelog

**Version 1: Created a basic website with just the skeleton of the portfolio I am planning to make**
- Built a basic nav bar
- Created sections so I knew how my site was to be layed out

**Version 2: I made a more advanced website with color choices and design decisions about where my skill is and what I am planning on doing**
- Added color and some flex boxes
**Version 3: I made changes and made the website responsive**
- added some images
- Made images and sections all work on mobile

**Version 4: Finally have a working site and logo that matches the rest of my site I just need to make the final stuff like creating a Database and connecting it to an API and showing it on my site**
- Made a logo and put in nav bar
- Started on making the API

**Version 5 : Made php and put it in my html to connect to local database**
- Using mysql I made a working databse but only locally

**Version 6 : Made php file seperate because it was afficting the JS and making it not work**
- I found that php in my html broke the JS

**Version 7 : Made php loop though Ajax script I wrote and this fixed the php**
- Found a short Ajax script that fixed it
**Version 8 : Made imporvments to code and added some extra header and paragraph text**
- Made it more obvious where each section of my portfolio is

**Version 9 : Connected my php to hera and created a database on hera mysql. I commented this out for now so I could work on the design more locally.**
- Got the database to display what  I needed it to display !!

**Version 10 : I connected my backend to my contact page and made it so i can recive emails once people have filled it out.**
- Made a working contact page I can recive emails from it

**Version 11 : Made some cool animations for my logo & my profile picture**
- Now when the my logo is clicked it rotates around
- When my profile picture is click(mobile) or Hovered(PC) it makes a shaking effect

**Version 12 : Made SCSS work in my portfolio & created stacking cards instead of hover & a loading effect when website is being slow**
- Big changes here I made SCSS work in my website
- Added a cool stacking effect when I scroll though my projects section
- Made a loading screen that will fade in to the website when its done

**Version 13 : Cleaned up page structure and moved more logic into reusable component files**
- Continued organizing project pages with shared modules and page-specific JS/CSS
- Reduced inline code so updates are easier to maintain

**Version 14 : Added a full README for this portfolio project**
- Documented project overview, tech stack, folder structure, and run instructions
- Added optional SCSS compile/watch commands and Netlify deployment notes

**Version 15 : Fixed Netlify 404 errors caused by broken/case-sensitive links**
- Corrected homepage links to valid page routes under /pages
- Fixed bad relative asset paths on root index page
- Updated page navbar/footer links to correct home/about routes
- Added Netlify redirects for old legacy URLs to prevent future 404s

**Version 16 : Big content overhaul — added the Philips case study and cleaned up every other page**
- Added the full Philips Museum "feedback wall" case study (AI-powered visitor feedback, my AI for Society minor project)
- Cleaned up and finished the FitPhone, Motivate and Diplora case studies
- Went through the whole site and made the copy more professional
- Switched the contact details over to my real email

**Version 17 : Reworked the About page and added site-wide polish**
- Rewrote my About Me copy and restyled the About page
- Added icon buttons and a GitHub link to the footer
- Added a "Suggested projects" section so people can jump between case studies
- Fixed the loading screen and added variations to the Philips sentiment visualisation

**Version 18 : Rebuilt the homepage as a proper project showcase**
- Redesigned the index with a cleaner structure and typography so it reads better and looks more interesting
- Every project row now shows a live visual — fanned phone mockups, tilted mockup decks, and an auto-playing "mini wall" demo inside a TV mockup for Philips
- Added a custom cursor on the case-study pages
- Fixed hover states, card design and animation smoothness

**Version 19 : Parallax and animation pass across the whole site**
- Added parallax sections to the FitPhone, Diplora and Motivate case studies and refined the parallax design
- Added a hero animation, fade-in reveals, a scroll cue and font fixes across pages
- Added internship/context badges on the homepage and case-study overviews
- Cleaned up the repo (untracked editor config, removed scratch files)

**Version 20 : CSS cleanup — removed dead rules and split oversized page stylesheets**
- Removed dead/leftover selectors across the page stylesheets (unused `header`/`header nav` blocks, `.Overview`, `.media-column`, `.pov-item`, `#navigation`, `#final-container .box`, stale `#reflection` branches, `frontend.css` reference)
- De-duplicated the custom cursor and halo styles by reusing `components/custom-cursor/custom-cursor.css` on the homepage
- Split the two largest page stylesheets into focused files: `diplora.css` → `diplora.css` + `diplora-final.css`, and `index.css` → `index.css` + `index-responsive.css` (cascade order preserved)
- Normalised file headers, removed stray run-on lines and empty placeholder rules

**Version 21 : Fixed broken routes and de-bloated the responsive CSS**
- Removed stale `_redirects`/README entries for retired pages (`/about`, `/thankyou`, `/drawphone`) and deleted the empty `drawphone.html` stub; legacy URLs now 301 to the homepage
- Dropped duplicate `loading-screen.js` includes on the Diplora and Motivate pages
- Deleted dead files: `js/pages/phillipswall-demo-fix.js`, `styles/pages/phillipswall-demo.js`, the unused `components/*/*.html` fragments, and stray `.pdf`/`.csv` assets
- Rewrote `styles/mobile-responsive.css` (523 → 284 lines): removed dead `[style*="…"]` attribute selectors, SVG rules, and legacy `#Onboarding`/`.Overview`/`.media-column` blocks, and merged duplicate media queries
- Extracted inline styles out of `pages/phillipswall.html` into the existing `.suggestion-row`/`.suggested-project-*` classes (also fixed the "You might also like" eyebrow colour)
- Removed the dead `.expanded-card` flip-card styles from `phillipswall-demo.css`
- Added a global design-token layer (`:root` custom properties) in `styles/style.css` and removed the redundant render-blocking font `@import`

**Version 22 : Deleted dead renderers and split the FitPhone stylesheet**
- Removed unused `components/project-page` renderers (`persona-grid.js`, `pov-grid.js`, `pov-hmw.js`, `questions-criteria.js`) — their `render*` functions were never called and the content (personas, POV/HMW boards) now lives in static HTML or no longer exists
- Split `styles/pages/fitphone.css` (898 lines) into `fitphone.css` + `fitphone-responsive.css`, loading the responsive file immediately after the base file to preserve cascade order

**Version 23 : Made internal links work when opened locally (file://)**
- Replaced absolute root-relative links (`/`, `/#about`, `/diplora`, `/motivate`, `/fitphone`, `/phillipswall`, `/pdfs/resume.pdf`) with relative paths so the site can be clicked through without a server (e.g. `pages/diplora.html`, `../index.html#about`, `motivate.html`)
- Fixed a broken logo reference in `pages/fitphone.html` (`../Images/logo.png` → `../images-optimized/logo.webp`)

**Version 24 : Performance pass — removed expensive compositing and layout thrash**
- Removed `mix-blend-mode: screen` from the cursor halo (a full-layer blend composited every frame) and all `backdrop-filter: blur` on the navbar, case-study nav, Philips demo, and TV mini-demo
- Stopped the custom cursor calling `getBoundingClientRect()` on every pointermove — it now only re-measures when the hover target changes
- Throttled every scroll-reveal handler with `requestAnimationFrame` so they no longer run `getBoundingClientRect()` over every `.reveal` element on every scroll event
- Skipped the WebGL Vanta globe for users with `prefers-reduced-motion`

**Version 25 : Tuned the Vanta globe (removed pointer "grab", lighter + brighter)**
- Disabled `mouseControls`/`touchControls` on the globe so it no longer follows/drags with the pointer (this was the "grab" feel) and does less per-frame work
- Reduced the globe's point grid (`points: 8`) for a lighter render
- Brightened the globe from `#6E07F3` to `#9a53ff` (the site's lighter accent) and set `color2` to match, fixing the darker-than-expected purple

**Version 26 : Load-time optimizations**
- Made the render-blocking Three.js + Vanta scripts `defer` so they no longer block first paint
- Added `preconnect` hints for Google Fonts, cdnjs, and unpkg on every page
- Merged the two Google Fonts `<link>` tags into one request per page
- Added `loading="lazy" decoding="async"` to all below-the-fold images (logos stay eager)
- Added a 2s fallback so the loading screen never blocks the page for too long

**Version 27 : Paused the Vanta globe while the hero is off-screen**
- The globe's WebGL render loop now pauses (via `IntersectionObserver`) once the hero scrolls out of view, and resumes when it returns — this stops it competing with page scroll, fixing the "grab"/stutter felt when scrolling down past the hero

**Version 28 : Kept competitor tables horizontal on mobile**
- Competitor-analysis tables and matrices no longer stack into a single column on mobile; on larger phones and tablets the columns shrink to fit, and on very small screens the rows stay horizontal and scroll sideways so they stay readable

**Version 29 : Restored the Vanta globe original look and feel**
- Returned the hero globe to its original deep-purple (#6E07F3) with the white accent dots and default point density (dropped the brighter #9a53ff colour, the monochrome `color2` override, and the `points: 8` reduction)
- Re-enabled `mouseControls`/`touchControls` so the globe rotates with the pointer again, while keeping the `defer` load, reduced-motion skip, and the off-screen render pause

**Version 30 : Brightened the hero globe and eased its scroll cost**
- Brightened the Vanta globe to the site lighter accent (#9a53ff) with white accent dots so it no longer reads as dark against the black hero
- Turned off the globe pointer-follow (`mouseControls`/`touchControls`) so it no longer grabs/catches as you scroll, and reduced the dot grid (`points: 8`) to lighten the WebGL render
- The globe now also pauses its render loop when the tab is hidden, on top of the existing pause when scrolled off-screen

**Version 31 : Frozen the hero globe into a static background**
- The Vanta globe now renders a single frame and then stops its WebGL loop, so it no longer redraws every frame and can not "grab" or jank the scroll (it scrolls like the static project-page heroes)
- Re-renders one frame on window resize so it stays crisp; pointer-follow and the off-screen/tab pause logic were removed as no longer needed
- Shrunk the dark bottom fade overlay on the hero from 40% to 18% so it no longer dims the globe

**Version 32 : Smoothed index scrolling and re-animated the globe cheaply**
- Replaced the scroll-driven reveal (which called getBoundingClientRect() on every reveal element every frame M-bM-^@M-^T the cause of the scroll grab) with an IntersectionObserver reveal
- Re-animated the Vanta globe but throttled its loop to ~30fps and capped its render resolution at 2x device-pixel-ratio, so it animates without the previous lag; removed the scroll-linked pause/resume that caused the grab when changing direction
- Reviewed the custom cursor: it already parks when idle and has no mix-blend-mode, so it was left as-is

**Version 33 : Re-enabled globe cursor-follow and fixed the index scroll CSS**
- Re-enabled `mouseControls`/`touchControls` so the Vanta globe follows the cursor again
- Changed `body { overflow-x: hidden }` to `overflow-x: clip` so `<body>` is no longer turned into a scroll container (a known cause of the index-only scroll grab)
- Removed the misleading `will-change: transform` hint on the full-screen globe canvas, which was promoting a large GPU layer and adding compositing work on every scroll frame

**Version 34 : Matched the Vanta globe to the site text purple**
- Set the globe dots to #6E07F3 (the same purple as the hero text/accent) and made them monochrome
- Set the globe background to a dark purple (#23153C) instead of black, so the whole globe reads purple rather than sitting on a black backdrop

**Version 35 : Reverted the globe background and removed the bottom fade**
- Reverted the globe background to black (the dark-purple background was not wanted)
- Removed the dark bottom-fade overlay on the hero entirely
- Kept the globe dots as the text purple (#6E07F3)

**Version 36 : Brought back the globe dots and matched them to the bottom-part purple**
- Made the Vanta globe dots unlit (MeshBasicMaterial) so they always render the true text purple (#6E07F3) instead of washing out under the white spotlight
- Restored the white globe lines/arcs (color2 back to white) so the purple dots read as distinct dots again

**Version 37 : Pinned the navbar and removed the white overscroll flash**
- Made the navbar stay fixed at the top on every project page (it was absolutely positioned inside the hero, so it scrolled away with the page)
- Gave the fixed navbar an opaque dark background so content does not show through while scrolling
- Set a dark background and dark color-scheme on the root element so the page edges never flash white when scrolling past the top or bottom

**Version 38 : Brightened the Vanta globe dots (kept the white lines)**
- Brightened the globe dots from the deep text purple (#6E07F3) to the site's lighter accent (#9A53FF) so they stand out more against the black hero
- Kept the globe's white lines/arcs (`color2`) white, so the brighter purple dots still read as distinct dots

**Version 39 : Thickened the Vanta globe lines**
- Rebuilt the globe's line meshes (sphere wireframe, outer arcs, latitude rings) as screen-space quads so they render ~2px thick instead of 1px — WebGL clamps `gl.lineWidth` to 1, so the normal `linewidth` setting has no effect in browsers

**Version 40 : Smoothed project pages and sped up their load**
- Deferred the PDF.js library and removed the redundant `pdf.worker.min.js` script tags (they were blocking first paint in the `<head>` on Motivate, FitPhone and Diplora)
- Replaced the scroll-reveal on all project pages with `IntersectionObserver` (reveal-once) instead of calling `getBoundingClientRect()` over every `.reveal` element on every scroll frame, which forced synchronous layout and made scrolling feel laggy
- Added `decoding="async"` to the lazy-loaded images so image decode no longer blocks the main thread

**Version 41 : Fixed the tablet navbar clipping and refreshed the About copy**
- Replaced the navbar container's fixed 28rem logo-menu gap with a viewport-scaled gap and stepped the nav padding/menu size down between 769px and 1100px, so the menu no longer runs off the right edge of the screen on tablets
- Rewrote the About section's off-screen paragraph: gaming (Counter-Strike and Old School RuneScape), music and movies are now the main interests, with cooking kept as just a casual interest

**Version 42 : Made images fully load behind the loading screen (no more chunky pop-in)**
- The shared loading screen now force-fetches and decodes every image on the page (including the `loading="lazy"` ones below the fold) while it is up, and only reveals the site once images, fonts and the window load event have settled — capped by a 2.5s timeout so slow connections are never held hostage
- Images now fade in the moment they finish loading (`.is-loaded` added by the loading-screen script) via a keyframe animation in `styles/style.css`, so nothing pops into view mid-scroll; the animation is used instead of a `transition` so it can't clobber the transform/filter transitions on project showcase decks, portraits and device cascades
- The loader now fades out over 0.5s instead of disappearing abruptly, and is removed from the DOM once the fade has finished
- Scroll reveals (`initRevealOnScroll`) and the hero character entrance now wait for `loading-screen:hide`, so their animations no longer play hidden behind the loader
- Added `<link rel="preload" as="image" fetchpriority="high">` hints for each page's first-screen images (logo, hero and first project media) so fetching starts before the scripts run
- Both the image fade and the loader fade are skipped under `prefers-reduced-motion`

**Version 43 (demo branch, not for release): Reframed the portfolio for implementation and support roles**
- Hero now leads with "Technical Implementation & Support Specialist | Systems & Product Builder", a supporting sentence about CRM/SaaS implementation and end-user support, and two CTAs that jump straight to the systems work and About
- Put the HubSpot card first in the showcase (media left, copy right so the rows keep alternating) and split the work into two quiet labels — "Systems & Implementation" and "Design, Programming & Implementation" — using the footer eyebrow type. Added an operational clause to each existing preview; the case studies themselves are unchanged
- Rewrote the About copy around transferable implementation and support habits (requirements into data models, end-to-end troubleshooting, documentation and non-technical support) while keeping the Fontys, Diplora, Motivate and AI for Society background
- Added pages/hubspot.html: a draft HubSpot onboarding and support ticketing case study with the full phase structure, pipeline strip, stage and property tables, workflow cards and labelled media placeholders. The page is noindex and its runbook link is a pending card until the sandbox build is documented
- Registered the new page in components/project-page/case-study-nav.js (own phase config), _redirects and the CSS validator

**Version 44 : Broadened the site for implementation, support, QA and development roles**
- Hero role line now reads Implementation · Application Support · QA · Frontend Development, with the subcopy cut to two balanced lines and no capability row under the buttons, so nothing competes with the headline or the globe
- About rewritten as four plain-spoken paragraphs (Fontys background and UK move, the Diplora and Motivate internships, the roles being targeted plus the two HubSpot certificates, life outside work), keeping the skill chips and GitHub/Email links and sitting the portrait in its own column; the purple silhouette outline around the portrait was removed
- Mobile hero cleaned up: the 3D globe shifts down and right and drops to 30% opacity with a dark wash behind the copy, the kicker sits as one balanced block instead of orphaning a word, the subcopy steps up to #d4d4d8, and the Projects / About me buttons stay side by side — desktop untouched
- The About portrait is now a link to LinkedIn (keyboard focus ring included), and LinkedIn sits between GitHub and Email in the About links row
- About closing paragraph now mentions gigs, cycling trips, fashion and design, drones, audio gear and Linux setups, alongside gaming and cooking
- Homepage cards say "View project" and their copy leads with the engineering work: BLE and device testing, approval and version control, OpenAI Vision and analytics, cross-platform release; the per-card tag rows were removed to keep the listings quiet
- Card copy rewritten to open with what was built (Flutter companion app, instruction and version-control tool, AI feedback wall, shipped wellness app) and the practical work behind it, in the owner's own wording
- The HubSpot card and its "Systems & Implementation" label are hidden from the homepage until that project is finished (the page itself stays online but `noindex`); its markup is parked in `docs/hubspot/index-card.html` so it can be pasted back in one step
- With that card gone, the remaining "Design, Programming & Implementation" label is hidden too, so the showcase opens directly on Diplora; both labels come back with the HubSpot card
- The About portrait outline is back, but only on hover/focus — at rest the stroke sits at zero opacity so the photo blends into the card
- Project dates aligned with the current CV: FitPhone Jun 2024 – Feb 2025 (four-week build), Motivate Feb 2024 – Jan 2025 (18-week internship plus the frontend work that continued afterwards)
- Project pages: titles carry the project and name, all five gained meta descriptions, roles read as the real engineering role (Flutter/Vue.js developer), and "case study" wording is now "project" — including the section nav's screen-reader label
- Diplora: BLE connection-state and recovery detail, plus a handover section covering the design system, WCAG standards, device test notes and known limitations
- Diplora iteration images keep their own aspect and are capped at 500px tall instead of being stretched to the column width (with the last three shrunk to 78%), so each one shows whole, sits larger in the column, and is never scaled above its own pixels
- Each project page's Overview now carries a Company row linking to the organisation: diplora.com, motivate.nl, the Philips Museum page, fitphone.nl and HubSpot (links get the accent colour and a soft underline)
- Diplora implementation phase collapsed from nine sidebar items to three — Build & Architecture, BLE Edge Cases, QA & Known Gaps, and Handover & Demo (with the working demo inside Handover) — and the closing conclusion condensed from four blocks to Compliance & Impact and Next Steps for Rollout
- Diplora prototyping phase collapsed from 14 sidebar items to four — Low-Fidelity & Usability Testing, Design Iterations from Testing, Final High-Fidelity Screens and Takeaways — keeping the five paper sketches, the iteration cards, the Figma prototype embed and the five-phone showcase, replacing the six full-width screen sections with a 3-up card grid, and dropping the duplicate prototype CTA
- Diplora requirements phase collapsed from five sidebar items (plus four requirement groups) into three — User Journey & Requirements, MoSCoW & Core MVP Flows, Personas & Takeaways — keeping the Figma journey map and both persona visuals, folding the WCAG/onboarding/device/emergency notes into the MoSCoW list, and keeping `#requirements-conclusion` as an anchor
- Legacy deep-link anchors (`#research`, `#research-conclusion`, `#requirements-conclusion`) now sit inside their sections so they travel with the phase re-parenting
- Diplora low-fidelity prototypes show five screens from the project document (four onboarding states plus the dashboard), rotated the way the document stores them and cropped to the paper, as uniform square tiles — 3-up on desktop, 1-up on phones. The bonus website image was dropped and the dashboard is unlabelled with the rest
- Diplora design system trimmed from four subsections to three — Brand Identity, Accessible Design Standards, and Scalable Components & Handoff, which now carries the old takeaway — with the phase Overview list updated and simple heading anchors (`#brand-identity`, `#accessible-design-standards`, `#scalable-components-handoff`) added
- The brand board now uses a copy of the artwork (`DiploraIdentity-light.webp`) with the dark-navy Diplora wordmark lightened to an off-white so it reads against black; the original file is untouched
- Diplora research condensed from nine overlapping blocks into five sections — Overview & Key Findings, User & Clinical Research, Accessibility & Internal Review, Competitor Analysis, Takeaways & Next Steps — with the competitor table moved up into that sequence, the phase Overview list and nav membership updated to match, and the old #research / #research-conclusion deep links kept as anchors
- Motivate: grounded observation numbers (3 plants, 4 plant contexts, 12 operators, 8 engineers, 89% wanting tablet access), approval and version-control logic, the on-site adaptation work, and the post-internship frontend contribution
- Philips: analytics and curation for museum staff, maintenance and handover, and the unverified "35% task completion" figure replaced with a qualitative statement
- FitPhone: reframed from prototype to shipped App Store / Google Play build, with the debugging, release and MoSCoW scope calls written up
- pdfs/resume.pdf replaced with the current UK-based IT support and technology consulting CV
- The hero title no longer clips its last line on phones; README and validator wording updated to match
- Diplora's navbar matches the rest of the site again: a page stylesheet set `.navbar-menu { width: 100% }`, which stretched the four links across the bar (menu 861px wide instead of 380px) while every other page kept them right-aligned
- Project pages no longer scroll sideways: `.suggestion-row` used `width: 100%` plus horizontal padding under content-box sizing, which added 64-96px to the document width on every project page and made the full-width navbar look broken once the page was scrolled horizontally

**Version 45 : Swapped in the current UI/UX, frontend & application support resume**
- `pdfs/resume.pdf` replaced with the new portfolio resume export: the header now leads with "UI/UX, Frontend & Application Support" over a "BSc ICT Graduate | Vue.js, Flutter & Web Debugging" summary line, the profile covers UI/UX through production code and plain-English support, and the certifications block carries both HubSpot Academy credentials alongside the refreshed skills, languages and LinkedIn handle
- Because every Resume link on the site (the navbar item and the footer Resume button on the homepage and all five project pages, plus the device-cascade navbar) already points at `pdfs/resume.pdf`, the swap needed no markup changes — the same URLs now serve the new document


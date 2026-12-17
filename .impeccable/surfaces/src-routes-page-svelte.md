---
version: 1
slug: "src-routes-page-svelte"
primary_target: "src/routes/+page.svelte"
related_targets: ["src/routes/about/+page.svelte","src/routes/projects/+page.svelte","src/routes/projects/[slug]/+page.svelte","src/routes/blog/+page.svelte","src/routes/blog/[slug]/+page.svelte","src/routes/certificates/+page.svelte","src/routes/contact/+page.svelte"]
---

# Public portfolio (home + public routes)

Mode: Persuade (home), Read (blog/project detail inherit the world).
Audience: recruiters / tech hiring staff judging a developer candidate fast. Action: open projects, download CV, send a message. Proof: published projects, write-ups, certificates from Supabase. Constraint: all copy CMS-driven; admin routes keep incumbent look.

## Direction contract

THESIS: The career read as a transit line: the visitor boards at the role, rides past each shipped project as a station, and terminates at contact. Refuses the split hero + equal card grid every dev portfolio ships.

OWN-WORLD: Cool enamel-white ground (#f2f3f1), near-black signage boards (#14181d) with white wayfinding grotesk (Overpass, heavy), tabular mono for station numbers and dates. Line colours as spot inks only: red #e1251b, blue #0067b1, green #00843d, yellow #ffc20e, purple #8e3b97; flat fields, square corners, no gradients, no glass. Raises: route line is one SVG path that tracks scroll (zoo map); fixed-width tabular slots for numbers and dates (nixie); spot inks as whole fields (riso); active empty space around the hero board (ikebana); labelled callouts on project imagery (mook).

STORY: Visitor sees name + role on a platform board, reads the stack as an interchange strip, rides the line through projects (stations), write-ups (departure board), credentials (tickets), and ends at the terminus with contact + CV.

FIRST VIEWPORT: Full-container dark platform board, red line strip on top; line badge + eyebrow top-left; name at ~96px white; headline below; primary yellow "View projects" button with CV and Contact as board buttons on the left column; hero image inset right on the board. Directly under the board, the stack interchange strip (coloured line badges). The route line drops from the board's bottom-left.

FORM: Transit line map & platform signage, grounded candidate 3 of 7. seed:127b570dae83e864

Signature interaction: scroll-tracked route line fill with a moving train marker; station nodes light up as reached. Motion grammar: single 400ms ease-out arrival, reduced-motion locks everything static.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

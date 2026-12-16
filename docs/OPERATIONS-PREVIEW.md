# Operations Consulting preview

Branch `codex/operations-consulting` adds Operations Consulting beside the existing
People Consulting site. Production (`nccg.ca`, Netlify project `nostracura`) is untouched.

## Routes

| Route | Page |
|---|---|
| `/` | Entrance: logo and two equal links |
| `/people/` | Existing People page (`#home #about #services #team #stories #contact`) |
| `/operations/` | Operations page (`#home #about #services #team #work #contact`) |
| `/liam/` | People biography, unchanged |
| `/operations/liam/` | Operations profile |
| `/privacy/` | Shared; `?from=people|operations` adds a link back to that contact form |

Legacy root anchors (`/#home`, `/#about`, `/#services`, `/#team`, `/#stories`, `/#contact`)
are resolved to `/people/#…` by an inline script in `index.html` before anything renders.
Query parameters are preserved and the history entry is replaced.

Division labels, routes and section anchors live in `src/divisions.ts`.
Operations copy and image paths live in `src/content/operations.ts`.

## Preview builds

Set these on the preview Netlify project only:

- `VITE_STAGING=true` (build): every page gets `noindex,nofollow`, `robots.txt` disallows
  everything, an `X-Robots-Tag` header is added, and the contact forms show a test-mode note.
- `CONTACT_DRY_RUN=true` (functions): the contact function validates same-origin requests
  and returns success without sending email. No Resend key is needed on the preview.

Without these variables the build behaves as production.

## Outstanding before launch

Content awaiting Liam's approval:

- Operations About, Services, Team and profile paragraphs are drafts. Service leads come
  from the Phase 1 designer brief; the Phase 1 guide itself was not available to the build.
- Our Work shows a holding card. Replace it with one approved engagement, or hide the
  section and the `Work` navigation item together.
- Operations profile restates only facts already on `/liam/`. Liam to verify role, dates
  and credentials.
- Operations enquiries go to `info@nccg.ca`. Confirm the recipient.
- Privacy Policy still describes two forms; update the wording once routing is confirmed.

Assets:

- `public/images/operations/` holds the eight photographs supplied for the preview
  (landing, hero, hero-mobile, about, services, team, work, contact; 1672 px wide).
  Confirm the usage rights for each before launch.
- The brief's other two references carry stock watermarks and were not used.
- Marked drawings or a scheduling desk for Services, as the brief asks, still need sourcing.
- Open Graph image is still the logo for every route.

Not yet done:

- Usability check with five visitors, VoiceOver pass, real-device testing.
- Lighthouse and Core Web Vitals field measurement on the preview URL.
- Analytics events for service selection and division switch.

## Operations V2 (branch `codex/operations-v2`)

Built from the UX audit; V1 stays on `codex/operations-consulting` for comparison.

- Page order: Hero, Services, About, Our approach, Team, Contact. Sections live in
  `src/sections/OperationsSections.tsx` and `Operations.css`.
- Type: Source Serif 4 (headings) and Manrope (text), self-hosted, Operations pages only.
- Services: all three stay visible (list beside a panel; accordion under 861 px).
- Contact intent: links call `setIntent` (`src/lib/intent.ts`); the form heading, request
  type, service and button follow it. Company and phone are optional.
- Our Work is hidden (section and navigation) until an approved engagement exists.
- Footer social icons are hidden on Operations until real profile links exist.
- Motion: photograph settles once, one gold line is drawn along the steel column
  (coordinates are tied to `hero.webp`; redraw the path if the photograph changes).

Draft copy awaiting Liam's approval in V2: hero sentence, service accents and task lists,
About heading, the three "Our approach" steps, contact headings.

## Operations V3 (branch `codex/operations-v3`)

Built from the V2 design and motion review; V2 stays on `codex/operations-v2`.

- The Operations contact form is its own component: `src/sections/OpsContact.tsx` and
  `OpsContact.css`. People keeps `Contact.tsx` unchanged.
- Type rule: Source Serif 4 for the heading and the confirmation, Manrope for labels,
  fields, buttons and helper text.
- Field order is required first (request type, name, email, details), then company and
  phone. On phones the two optional fields open from "Add company and phone".
- States: inline errors tied to their fields, a fixed-width sending state, an inline
  failure message, and a confirmation that takes focus and greets the visitor by name.
- Motion is CSS only: 250 ms field reveal, 150 ms heading and error fade, 350 ms
  confirmation. All of it is off under `prefers-reduced-motion`.
- The navigation highlights the section crossing a line 40% down the viewport, so tall
  sections such as Contact are marked correctly (applies to People as well).

Draft copy awaiting Liam's approval in V3: the three contact headings and their lead lines,
field labels and error messages, the confirmation text.

## Operations V4 (branch `codex/operations-v4`)

Motion pass over V3; the visual design is unchanged. V3 stays on `codex/operations-v3`.

- Motion tokens live in `src/index.css` (`--ease-out`, `--ease-in-out`, `--motion-*`).
- Services accordion (phones): sections open and close together over 250 ms, and the
  heading that was tapped is held in place while sections above it close
  (`holdInPlace` in `OperationsSections.tsx`). Keyboard changes are immediate.
- Entrance: logo fades in, the gold seam is drawn once, arrows follow; pointing at one
  panel dims the other to 84% and warms the photograph.
- Entrance to hero: the chosen photograph opens to full screen through a View Transition
  (shared name `division-stage`); browsers without it change page immediately.
- Hero line settles to half strength after it is drawn.
- Our approach: one gold line joins the three steps when they are first seen
  (horizontal on wide screens, vertical on phones). Text never waits for it.
- Contact: the send button reads "Request received" before the confirmation appears;
  field focus is a crisp gold border without a glow.

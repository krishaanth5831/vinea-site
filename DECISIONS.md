# Decisions

Judgement calls made while building this, recorded so they can be argued with
later. Written during an autonomous build, so nothing here was confirmed first.

## Copy

**The brief contradicts itself about the grower ask, and rule one wins.**
The sections list asks for "an honest ask for 40 minutes of their real
problems". Hard content rule one bans every number on the site and names hours
explicitly. Rule one is labelled hard and stated absolutely, so the ask is
expressed qualitatively instead — "a short, bounded conversation". If the
intent was that a concrete duration is worth the exception, this is the one
line to change, in `src/content/contact.ts`.

**"One" is allowed where it means "a single".**
Rule one targets figures: digits, durations, currency, counts, percentages,
years. It is not read as banning the word one, since the brief's own sanctioned
phrasing is "one chassis in the aisle". Actual counts were removed — a contact
heading reading "Two different conversations" was cut for this reason, and
"the most tractable of the five" became "on this list".

**No numerals anywhere, including as decoration.**
No section numbering, no copyright year in the footer, no dates beyond the
bare word August. `npm run audit:copy` fails the build check if any digit
reaches the rendered page.

**Traction claims appear only as denials.**
The phrases "design partners" and "letters of intent" do appear, but only in
the list of what does not exist. The audit flags them for reading rather than
failing on them.

## Structure

*Superseded by the rebuilds below — the nav is now What went wrong, The
question, Refusals.*

**One page with anchors, and the nav labels map like this.**
The brief gives five nav labels and seven sections, so the mapping is fixed
here rather than drifting:

| Nav label           | Anchor                       |
| ------------------- | ---------------------------- |
| what we're building | `#what-that-points-to`       |
| for growers         | `#for-growers`               |
| for investors       | `#for-investors`             |
| about               | `#where-this-stands`         |
| book a call         | cal.com booking page         |

The method, the task map and the pushback carry the argument but are not in
the nav, because the brief fixed the labels. The method is reachable from the
hero's second call to action; the other two by scrolling.

**The grower objection is not a testimonial.**
It renders as prose in the page's own voice, with no name, company, photograph
or quotation styling, because the brief rules out presenting any grower as an
endorsement or design partner.

## Design

*Superseded by the pivot rebuild below — dark by default, light on request.*

**Light only.** A neutral base plus a single accent was specified; a dark
theme was not. `color-scheme: light` is set so browsers do not tint form
controls. Adding a dark theme later means adding tokens, not restructuring.

*Superseded by the pivot rebuild below — Geist throughout, and no photographs.*

**Instrument Serif for display, Inter for text**, both self-hosted through
`next/font`. One display face, one text face, as specified.

**Tailwind v4**, which is what `create-next-app` installs. There is no
`tailwind.config.js`; the tokens live in `@theme` in `src/app/globals.css`.

**Above-the-fold motion is CSS, not JavaScript.** A JavaScript animation
library sets its initial state after hydration, which left the hero heading at
zero opacity and delayed the largest contentful paint. GSAP drives everything
below the fold, which is where it earns its place.

**The reveal observer root extends far upward.** Reveals fire once, so a
reader who loads the page and flicks straight down could outrun hydration and
strand whole sections invisible. Anything already above the viewport now
reveals as soon as its observer attaches.

## The redesign

The first build of this site was a quiet editorial page. It was rebuilt as a
technical drawing, taking its structure from boat.dev and its content from the
glasshouse.

**GSAP and Lenis replaced Framer Motion** rather than joining it. Running two
animation libraries would be two ways to do one job, and the scroll-driven
work this design wanted is what GSAP's ScrollTrigger is for.

**`scroll-behavior: smooth` had to go.** Lenis owns scrolling now, and the two
fight when both are on — the same CSS rule is what made an earlier round of
scroll testing behave strangely. Same-page links are handed to Lenis instead.

*Superseded by the pivot rebuild below — Geist throughout, and no photographs.*

**Typefaces and photographs came from the first version of the site.** General
Sans and IBM Plex Mono were already chosen there and already licensed, and the
glasshouse photography was already graded. They are credited in CREDITS.md,
which landed in the same commit as the files.

*Superseded by the pivot rebuild below — Geist throughout, and no photographs.*

**Photographs are confined to the task map**, framed and captioned like plates
in a manual. Line art is the stronger idea here and photography is the
optional one; if the two had fought, the photographs would have gone.

*Superseded by the night shift below — the picture of the robot is a pinned stage.*

**No pinned or hijacked scrolling.** A pinned horizontal sequence was the
obvious thing to build with ScrollTrigger and the thing most likely to break at
phone width. The scroll-driven motion that survived is a marker travelling a
rail beside the task list, which degrades to nothing on a phone and under
reduced motion.

**The content rules still bind.** boat.dev's most copyable components — the
price block, the comparison bars — are number-carriers, and this site carries
no numbers. They were not ported. `npm run audit:copy` still fails on any digit
reaching visible or spoken text.

## The pivot rebuild

The site was cut down and restyled to say one thing: Vinea is back at square
one, talking to growers about what hurts and what today's machines miss.

*Superseded by the second rebuild below — five parts, told in the founder's
words.*

**Four sections, roughly two hundred words.** Hero, why the pivot, what
growers say today's machines get wrong, and the ask. The method, the task
map, the platform, the pushback and the status sections were removed, along
with their components and content files. The grower findings reuse the real
pushback from the old objections section — cutting vine instead of stem,
fruit off the truss, slower than a person, single-job machines standing idle,
capital risk and who fixes it mid-row. Nothing new was invented.

**The "pivot language" audit rule was removed.** It was written for the first
brief, which wanted no mention of a pivot. The pivot is now the message.
Digits are still banned; "one" in "square one" is flagged for reading and is
intended.

*Superseded by the second rebuild below — the caveman styling was taken out.*

**Styled after getcaveman.dev, without its green.** Near-black ground, Geist
and Geist Mono, pill buttons with an icon chip, hairline and dashed rules,
a starfield and rays, a two-tone headline and a scrubbed grey-to-white
statement. Its illustrations, logo wall, statistics and wording were not
copied. The accent is left out entirely — black and white for now, and adding
one later is a single token in `globals.css`.

**Dark is the default unconditionally**, not taken from the OS preference,
because that is what was asked for. A saved choice of light is applied by an
inline script at the top of `<body>`, before anything paints, and
`suppressHydrationWarning` on `<html>` lets it stand. The switch picks its
icon in CSS from `data-theme`, so server and client markup never differ, and
opens the new theme as a circle through the View Transitions API where it
exists.

**The logo is the diamond pixel mark chosen in June 2026**, from the "Final
Logo" note in the old Vinea vault. It is redrawn as SVG in `Mark.tsx` so it
takes `currentColor` and flips with the theme. The A in the wordmark has no
crossbar and is drawn, not typed: Geist has no Greek, and a typed lambda would
be read aloud as "lambda".

**Geist Pixel is self-hosted, Latin subset only.** Through `next/font/google`
it builds with a warning, since Next has no fallback metrics for it.

*The scrubbed statement described here was removed in the second rebuild.*

**Hero motion is still CSS; GSAP takes everything decorative or below the
fold.** The mark above the hero assembles from GSAP, hidden beforehand by a
`js` class the inline script sets, so it never flashes complete first. The
statement scrubs a colour-mix variable, never opacity, so no word is ever
unreadable.

## The second rebuild

The first pivot version copied getcaveman.dev too closely and read as a set
of effects rather than one story. It was rebuilt around the founder's own
account of the pivot, and around material only Vinea has: the mark.

**The narrative is the founder's, in the first person.** Growers said yes to
the robot; it was politeness, not pain; so the pitching stopped. Every call
now turns on one question — what automation have you already been shown, and
why didn't you buy it? — and the refusals so far are the findings. "I", not
"we", because it is one person making the calls.

*Superseded by the night shift below — the mark's story and the thread are gone.*

**One through-line instead of many effects.** The mark comes apart and
collapses into the empty cell at its own centre — square one. A thread falls
from that square through the question and the refusals, and at the ask the
mark grows back out of it. Section openers are lengths of that thread.

**Caveman's pieces were removed**: the pill buttons with an icon chip, the
centred hero on a starfield, the glow, the rays, the dashed columns, the
two-tone headlines, the grey-to-white scrub and the accordion. The "we are
here" square field went with them. Buttons are square-cornered like the
mark's cells, with a fill that rises on hover and an arrow drawn in cells.

**One sticky stage, done in CSS.** The hero and the pivot share a
`position: sticky` stage inside a tall section, not a ScrollTrigger pin:
pin-spacers arrive after hydration, which risks layout shift, and fight
Lenis. The tall layout is gated in CSS on `.js`, motion allowed and a screen
at least 600px tall; anywhere else the same markup is a plain, readable
stack. `STAGED` in `Story.tsx` repeats the gate and the two must agree.

**The refusals stack as sticky cards**, each with a small looping drawing in
the mark's cells: the cut landing on the vine, a person outrunning the
machine, one busy column in an idle year, a machine stalled mid-row.

**The question types itself out, without reflowing.** The travelling cursor
is absolutely positioned and moved with transforms, and the resting cursor
holds its place in the line from the start. An inline cursor that moved
between characters shifted the heading's lines and failed the layout-shift
gate.

**One motion vocabulary**: `expo.out` for anything entering, `none` for
anything scrubbed, lines rising out of masks for headings. Lenis is a little
heavier (`lerp` 0.085), and every trigger is measured again once web fonts
have loaded.

## Deployment

**Deployed through the Vercel MCP connection, not the Vercel CLI.** The CLI is
not installed, there is no `VERCEL_TOKEN`, and `vercel login` is interactive,
so it could not be used unattended. The authenticated MCP connection to the
team `krishaanth-ramaraj` was used instead.

**The live site was not touched.** `getvinea.nl` and `www.getvinea.nl` are
attached to a separate, pre-existing Vercel project called `vinea-website`,
with the apex redirecting to www on a 308. That project was read to confirm
this and otherwise left alone. This build deploys to a new project,
`vinea-site`, on its own `.vercel.app` URL. Pointing the domain here is a
manual step, written out in the README.

**`metadataBase` is `https://getvinea.nl`.** Canonical and Open Graph URLs
describe where the site is intended to live, not the preview host. Nothing
about this affects the preview deployment.

## Left open

**The LinkedIn URL in the footer is a guess.** It is built from the name and
has not been opened or verified. It is one line in `src/content/site.ts`.

**Lighthouse was not run as a full audit.** The instrumented metrics that the
brief actually names were measured directly in headless Chrome instead: layout
shift is zero at both 390px and 1440px, and the largest contentful paint lands
at the same moment as the first contentful paint. A scored Lighthouse run
against the deployed URL is still worth doing.

**No analytics, no CMS, no database, no auth**, as specified. Vercel's own
analytics are not enabled either, since that is a dashboard toggle.

## The deck and the calculator

Added in October 2026, on a branch, at the founder's request: the pitch deck
on its own page, and an ROI calculator for growers that keeps what they
enter.

**Two new pages, not two new sections.** `/deck` and `/roi` are long and
built for a different job from the home page, which stays a single thread
read in under a minute. The header links to both from `md` up (the home
page's own sections join from `lg`, where they fit), and so do the footer
and a line under the hero. The hero's old note, "No hardware. No pitch.
Just questions.", sat badly next to a pitch deck, so it became that line;
the rest of the square-one story is untouched for now.

**Figures are allowed in two marked places, and nowhere else.** The deck's
slides and the calculator carry `data-numbers`; `audit:copy` and
`check:responsive` cut those regions out and still fail on a single digit
anywhere else, including the opening prose of the new pages. The rule's
own source says "no numbers unless K7 asks", and both were asked for.

**Which deck, and what was cut.** The page carries "Vinea Pitch Deck v6
Send" (since 14 October 2026; v5 Send before it), the reading copy with
sourced figures, trimmed because a public page reaches growers as well as
investors:
- the data-licensing paragraph is cut from the business model, since the
  narrative keeps it for investor pitches only;
- the line about eternal.ag's founder's earlier company is cut;
- the thank-you slide carries `krishaanth@getvinea.nl` rather than a gmail;
- the WUR shares say what they are shares of. The source gives 29%, 26%
  and 21% as shares of the six main crop jobs it studied, not of every
  hour on the farm.

v6 tells one story instead of repeating the crew idea four times: the
problem, the robots that have tried, why they stall, then Vinea. The
capture kit folds into "Crews teach the robots", "Where the hours go" folds
into the problem, and "Every crop under glass" becomes two slides: an
expansion plan by hectares and a market slide. The market slide sizes TAM,
SAM and SOM by harvesting spend alone at the grower interview's €5 per m²,
so it uses no wage assumption beyond what the deck already quotes; it is
labour spend, never Vinea revenue. Sources and the method are in the
vault's "(C) Vinea Pitch v6 Send — Copy, Numbers and Sources".

**The deck is rebuilt in the site's own drawing, not embedded.** The Canva
deck's forest, lime and Anton would fight a black-and-white page, and a PDF
in a frame is neither readable on a phone nor searchable. The slides are
text in the site's type, alternating ink and paper the way the printed
deck alternates colours, with drawings made of the mark's cells where a
slide has a figure: cells lit for "a third" and "four in five", a split bar
for where the hours go, SPINE carrying its modules. The PDF download is
printed from this page, so it carries the same trims.

**One motion vocabulary, still.** The deck uses `expo.out` for anything
entering, lines rising out of masks for headlines, and the stack's
"settle back" from the refusals, scrubbed with `ease: none`. The stack is
measured off the list rather than the slides, because a stuck slide reports
where it is stuck. A conditions object passed to `gsap.matchMedia` only
runs while one condition matches, so the deck adds an always-true one;
without it, phones never set up their reveals and every slide stayed blank.

**Vinea's cost is a share of the labour it replaces, never a price.** The
calculator needs a cost to show a saving, and the standing rule is no Vinea
price figures and pricing always provisional. Rent is a slider, "as a share
of the labour it replaces", defaulting to 70% and tagged provisional. That
default is the one number here that is a Vinea decision rather than a
source; change it in `DEFAULT_INPUT` in `src/lib/roi.ts`.

**Every default says where it comes from.** Hours per hectare (9,450) and the
harvest and leaf-removal shares come from the WUR GWorkS tomato report and
link to it. Lowering is an estimate (the six main jobs leave about a quarter
of the hours to clipping, lowering and truss pruning; a third of that), as
are scouting, labour cost, wage growth and hours per worker. How much of a
job robots take over is "your assumption", never a stated capability: a
throughput or uptime figure would read as a traction claim. The grower
interview's harvesting cost of €5 per m² is shown beside the reader's own
figure as a cross-check.

**The totals add up.** eternal.ag's own calculator shows five-year totals
that do not reconcile with its lines. Here every figure comes from one pure
function, the method is printed under the calculator, and
`npm run check:roi` asserts that the lines add to the totals.

**Storage: a private Vercel Blob store, one file per estimate.** It needs no
new account or terms screen, and private stores have no public URLs. The
API connection used for this build could not create a store (403), so the
existing private store `vinea-website-blob` (Frankfurt) was connected to
`vinea-site` in the dashboard instead. The README says how. Postgres would be the move once
there are enough rows to query; the CSV export covers reading them until
then. The export has no password, at the owner's request. It answers only on
the project's `*.vercel.app` addresses, which Deployment Protection already
puts behind a Vercel login, and returns 404 on getvinea.nl. The lock is
therefore Vercel's login, and turning Deployment Protection off would open
the route, which the route's own comment warns about.

**A record says which answers were given.** Role, country, crop and heating
pipes start unanswered and are stored as `unanswered` until chosen, and each
record lists the inputs the reader actually changed. Without that, a row
reading "grower, Netherlands, pipe rails, truss tomatoes" could just be the
defaults nobody touched.

**Saving is explicit, and contact is optional.** Nothing is stored until the
reader presses save. No IP, cookie or user agent is kept. An email is only
accepted with the consent box ticked, the privacy line names who keeps the
data, why, and how to have it deleted, and a hidden field plus a minimum
time on the page turn away simple bots. A full privacy notice is still
owed before this is pushed hard; the narrative already flags GDPR for the
capture work, and this is the same lawyer conversation.

**Plain anchors between pages.** Full navigations let the browser run a
cross-document view transition, and give each page a fresh Lenis and
ScrollTrigger setup. The theme switch's own view-transition rules are now
scoped to a class it sets, so they no longer cancel the page transition.

**The footer's LinkedIn link is fixed.** It was a guess built from the name;
it now points at the profile behind the deck's QR code.



## The status rebuild (2026-11-03)

The home page no longer tells the "back to square one" story. That story,
and its one question ("what automation have you already been shown, and why
didn't you buy it?"), date from late September. Since then the grower
meetings replaced blank-slate questions with hypotheses, and they moved the
bar: growers compare a robot with a person, not with other robots. The page
now says what Vinea is, how it works, the modules and how far along each
is, where Vinea stands, and a roadmap.

**Order:** story (why Vinea) → the bar → why growers haven't bought → how it
works → modules → where it stands → roadmap → talk. The Story stage, its
timeline and the closing rebuild of the mark are unchanged; only the beats
changed.

**"Too narrow" became "Too fixed".** The meetings disproved "one robot per
job" as the real objection, so that card went. It's replaced by the finding
that agency crews can be scaled to the busy weeks and let go, and a bought
robot can't. That's why Vinea is rented. Its idle-column drawing already
showed that, so the drawing stays.

**Where it stands.** Traction is stated as it is, including what hasn't
happened: no letter of intent signed, nothing run in a working greenhouse.
No counts (meetings, episodes) and no grower names. Naming a grower needs
their permission. No cofounder line: outward, Vinea is presented as a solo
founder. No data-licensing line, by the narrative's own rule.

**Module stages** are three words: in simulation, designed, not started.
Only BLUSH and SHEAR are "in simulation". HOIST is designed in CAD. RAVEN
and SPINE haven't started, and SPINE comes last by the founder's decision.

### The email address

The getvinea.nl mailbox stopped receiving mail on 2026-11-03, so every link
now goes to the founder's gmail. The address is defined once (`EMAIL` in
`site.ts`), and every mailto link is built from it. It holds digits, so both
copy checks cut out email-shaped text before the digit check. Only text
shaped like an address is cut, and a digit anywhere else still fails. This
was chosen over wrapping the address in `data-numbers`, which stays meant
for figures. `public/vinea-deck.pdf` has to be reprinted with
`npm run export:deck` to pick up the new address.

### The deck, corrected

`/deck` was corrected on the site and no longer matches the Canva v6 Send
word for word:
- **How it works:** the capture tool no longer claims "the same soft fin-ray
  jaws" for deleafing and rehanging. SHEAR uses rigid jaws with a blade, and
  HOIST has no fin-ray. The founder called that line a mistake on
  2026-10-27.
- **How BLUSH harvests:** whole trusses rather than single cherry tomatoes.
  The truss is ready when its tip fruit is colouring and most of the rest
  are ripe. A blade at the fingertips cuts the stalk and pads hold it. The
  steps are Find, Steer, Cut, Hold.
- **Progress:** rewritten to match the bench and the simulation as they are.
- **Competition:** Polybot added, as "backed by SPRIND". Sources give
  different amounts (a validation grant, and close to a million), so the
  slide gives none.
- "told us" became "told me" and "We start" became "Vinea starts", for the
  solo framing.

## The night shift (2026-11-14)

The owner asked for the black-and-white, text-only look to go: colour,
pictures, stronger motion, a home page that says what Vinea is, and a roadmap
that reads as one. This section replaces "black and white only", "no
photographs" and "no pinned scrolling" above.

**The finding that set the direction.** Twenty-odd robotics and farm sites
were captured and compared. The good ones are not colourful: a quiet dark or
pale ground, one accent, and a lot of pictures. So the change is a coloured
ground, one accent and pictures, not many colours.

**Palette: night shift.** A green-black ground and the pink-violet of LED
grow lights as the one accent. Orange was ruled out because most greenhouse
and farm robot sites already use it. The accent is kept for the one action,
the place Vinea is on the roadmap, and the part of a picture being talked
about.

**Grower first.** The home page is written for a grower: the job and the
place in the headline, the how in the line under it. "Physical AI" stays in
the deck. The order is what it is → the jobs → how it learns → objections →
where it stands → roadmap → the ask. The mark's scroll story, the thread and
"the bar" section were removed; the Wageningen trial line went with them.

**No footage in the hero, and no simulation frames anywhere.** The owner's
call: simulated footage of the product looks poor. The hero shows the empty
aisle, the part that already exists.

**Concept renders, labelled.** The pictures of the robot are rendered in
Blender from a script in `scripts/blender/`. The robot has not been built at
full size, so every render carries a "Concept render" label. The site's own
rule about not overstating traction applies to pictures too.

**A module is the whole unit, and the swap is shown in place.** A module is a
plate with everything for one job on it. In the scroll sequence one lifts off
the base and the next comes down, where the robot stands. The simulation's
whole-greenhouse demo does the swap at the end of the path; the page shows it
in the aisle because that is where the camera is, so the copy says only that
the base takes on a different module, not where.

**HOIST is its own machine.** It is modelled on the wire-rider design chosen
in the H.O.I.S.T repo: a tall mast, a beam out over the row and a head that
rests on the crop wire, with no arm. Its job is shown from a second camera
under the wire: the head turns a plant's winding hook about the wire to let
out twine, and the plant comes down. Moving the hook along the wire
afterwards is not shown.

**A plate and a layer, not whole frames.** A whole frame takes about a
quarter of an hour on a CPU. The sequences are a still background plus a
clear layer of only what moves, drawn one over the other on a canvas, which
cut a frame to under a minute and the whole sequence to a couple of
megabytes. The marks the robot's camera puts on the trusses while it looks
are drawn by the page, at positions the render prints.

**The capture device is not named, but it is shown.** It isn't chosen. The
copy says what it does ("a small capture device records how they reach, cut
and hold"). The first version of the loops showed a reach as bare lines of
light, to commit to no device; the owner found that it explained nothing
(2026-11-15) and picked the picture: a gloved hand cutting a truss with
snips, with a small camera strapped behind the wrist. That is the wrist unit
from the capture plan and the leading candidate. If the device changes, the
Record loop is re-rendered; the words don't have to change.

**The three loops are one job, three times.** Record is the crew member's
hand and the wrist camera. Learn is recordings, as small screens, travelling
into an arm drawn in light that rehearses the reach: the owner's choice of
how to picture training. Work is the robot's arm making the same cut and
carrying the truss away.

**Antler is a residency.** The page says Vinea is being built "in Antler's
residency". It is not called backing or funding, because there is none until
Antler's investment committee decides.

**No dates, still.** The roadmap says when in words (this autumn, this
winter, next season), since the no-digits rule stands.

**Objections get answers.** "What growers told me" used to list why growers
haven't bought a robot and stop. Each now carries what Vinea does about it,
worded as the plan it is.

**Corrected claims.** "Published openly" (the harvest data is no longer
public), "on top of an open robot foundation model" (today's training is a
smaller model taught by a scripted teacher in simulation) and the handheld
capture tool were taken out of the home page and the deck text.

**Left open.** The deck PDF has not been reprinted with the corrected text.
There is no founder photo and no booking link yet; both were suggested. The
getvinea.nl mailbox is still broken, so mail still goes to the founder's
personal address.

## The deck moves to v9 Send (2026-11-18)

The owner asked for the current deck on the site, with its animations,
renders and clips all playing, once the deck was ready. `/deck` now carries
"Vinea Pitch Deck v9 Send" (13 slides, cut down from the 21-page v8 Send),
replacing v6 Send. It is still rebuilt in the site's own type and tones, not
embedded. This section replaces "Which deck, and what was cut" above for the
slide list; the reasons for each trim there still hold.

**Simulation footage, on this page only.** The night-shift rule says no
simulation frames anywhere. The owner's request for the deck's clips is the
exception, and it is limited to `/deck`: the home page still shows only
concept renders. Every picture on the deck says what it is in its caption
(concept illustration, illustration, simulation, scripted mock-up), and the
mock-up's caption says its arms are stand-ins.

**What the page keeps from the site's own rules, against the Canva text.**
- The data-licensing paragraph stays out of the business model.
- The pilot line ("a grower has seen the full-system demo, and we are
  working out a first pilot") is out: traction is only ever stated as a
  denial here.
- "On top of an open robot foundation model" stays out of the text, as it
  was on 2026-11-14. The explainer clips still carry that label, as the
  concept they illustrate.
- The WUR shares stay shares of the six main crop jobs; lowering is one of
  them, so only scouting comes "on top". The Canva v9 was corrected to match.
- Polybot stays "backed by SPRIND", without an amount.
- For space, the competition paragraph is shorter than the Canva one, and
  the Four Growers savings claim is left out.

**Media.** The clips and stills live in `public/deck/` under neutral names.
They come from the deck's media folder outside the repo. The clips were
re-encoded once to H.264 at 1600x900, CRF 24, with the index at the front
(faststart), so they start streaming at once; together they weigh about
5 MB. Each clip has a WebP poster taken from a moment that shows the job
(the explainer clips' first frame already holds their end state).

**Playback.** A clip plays from its first frame each time its slide becomes
the current one and pauses when the slide is left, so a reader sees each
take whole. The stack keeps covered slides on screen, which is why the
slide index decides, not an intersection observer. Under reduced motion
nothing starts on its own and the clips show their controls. Print shows
the poster as an image.

**Fit.** On a staged slide the figure column is a size container, and a
picture is held to the height the headline leaves, so a short screen gets
a smaller picture rather than one that runs off the slide. Table slides get
a slightly smaller headline, and on screens under 50rem tall the table
rows tighten. Checked at 1920x1080, 1440x900, 1366x768, 1280x720 and a
phone: every slide fits, and only the current slide's clips play.
`public/vinea-deck.pdf` was reprinted from the page (13 pages).

## The cofounder page (2026-11-26)

`/build` is a page for cofounder candidates, sent to them directly. It is
not in the nav or the footer. Its shape follows a founder's "build this with
me" page that the owner liked: the ask, how it works, the hard part, where
it stands, why, who, how we'd start, about me, and a call. The words are the
owner's own.

**Candour.** The page names the gaps plainly, because a technical candidate
judges it on them: nothing has run in a greenhouse, no crew has been
recorded, no grower has signed, and the learned skills aren't good enough
yet. The letter-of-intent line matches the home page's status column.

**No terms yet.** "How we'd start" promises no pay and no equity figures.
It says what the steps are and that either side can stop. Change it here
when the owner decides the terms.

**Rules kept.** No digits, Antler named as a residency, no data licensing,
the full-time wording (no "student"). The clips are the home page's three
Learn loops, labelled as concept renders. `audit:copy` and
`check:responsive` both cover `/build`.

## Who's building it (2026-11-30)

From the landing-page research in the vault (`06 Thoughts and Notes/reports/Robotics
landing pages for Vinea`): the home page answered what and for whom, but not
why now or who. The owner's calls on that report:

- **Headline kept:** "The night shift, taught by your crew." Theseus (a
  supermarket robot) calls its robot a "night shift robot"; not a reason to
  change.
- **Why now, two sentences after the hero** (`whynow.ts`). Taken from /build
  without its "nobody has recordings" claim, which can't be checked. What
  before why still holds for everything below it.
- **A founder section with a real photo** (`who.ts`, after How it learns).
  The photo is the owner's own, cropped and stripped of metadata
  (`public/founder/krishaanth.webp`). The founder paragraph and chips moved
  here from Where it stands. The hero carries a one-line byline with a small
  crop of the same photo, linking to it. Nav gains "Founder". No farm story,
  at the owner's request.
- **Full-time, never a student.** The TU/e degree line and chip are gone from
  the home page and the web deck.
- **Antler: incoming founder in the March 2027 cohort.** This replaces "Antler's
  residency in Amsterdam" (the city was never checked). It is still not
  called backing. The year is on the page at the owner's request, so both
  copy checks cut out exactly "March 2027"; any other digit still fails.
- **/build stays unlisted.** Nothing on the home page links to it.
- **HOIST has one description everywhere:** it lowers the plants. A mast
  carries a head up to the crop wire and turns each plant's hook to let out
  twine. "Rehangs" and "moves the hooks along the wire" are gone from the
  home page, /build and the web deck, because the design and the render show
  only the lowering. The ROI calculator keeps "Lowering and rehanging" as the
  name of the grower's labour task.
- **The ask names every reader.** Growers, engineers and investors in the
  lead, plus a quiet "Robot lab or research partner? Write to me" mail link.
  No data talk.
- **Share image.** `src/app/opengraph-image.png` (and `twitter-image.png`),
  made with ImageMagick from the aisle render and the hero words in Geist.
  It shows the empty aisle only, so it carries no concept-render label.
- English only, for now.
- Not done: a real captioned clip in Where it stands (no real-arm clip
  exists yet), and `public/vinea-deck.pdf` still has the old founder line
  until `npm run export:deck` is run again.

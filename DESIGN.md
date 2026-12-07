# WorkChronix website: design notes

How the prototype looks and moves, for whoever builds the real site.

## Brand

- **Logo:** the Crossed W. W is the first letter of WorkChronix and X the last. Navy strokes stand for "Work", the blue X for "Chronix". The full logo pack, with usage rules, is a separate deliverable.
- **Wordmark:** "Work" plus "Chronix" in Plus Jakarta Sans ExtraBold. On dark backgrounds "Chronix" is periwinkle.

## Colour

Navy carries the big moments (hero, scroll story, closing call to action). White and a soft tint sit between them.

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#17204F` | Hero, story, closing band, header |
| `--deep` | `#0E1120` | Footer, prototype banner |
| `--blue` | `#374EBE` | Primary buttons and links on light |
| `--peri` | `#7C93F5` | Primary buttons and accents on navy |
| `--accent` | `#5B6FD8` | Focus rings, highlights |
| `--on-navy-2` | `#C3CAEB` | Secondary text on navy |
| `--text` / `--muted` | `#111827` / `#4B5563` | Body text on light |
| `--bg-2` | `#F1F3F9` | Tinted sections |

Each module has its own hue for its icon and in product screens: TimeSync `#5B6FD8`, Leave `#12B76A`, Expenses `#F59E0B`, Mini HR `#7C93F5`, Projects `#3B82F6`, Performance `#F97316`, TalentSync `#A78BFA`, IT Helpdesk `#94A3B8`.

## Type

- One family: Plus Jakarta Sans (400 to 800).
- Headlines: weight 800, tight tracking (down to -0.04em), balanced line breaks. Home headline up to 92px.
- Body: 17px, line height 1.6.
- Numbers in product screens use tabular figures.

## Layout

- Content width 1200px. Side gutter 16px on phones, up to 40px on desktop.
- More space above a heading than below it. Sections are 72 to 120px tall at the edges.
- Product screens break out of the navy hero into the section below.
- One faint texture only: thin lines at the logo's stroke angle, on navy.

## Icons

One drawn set: 24px grid, 1.75 stroke, round ends. No emoji or text symbols as icons.

## Motion

- **Focal moment:** the logo draws itself stroke by stroke in the hero, then the product window rises and fills with updates from different modules.
- **Continuity:** the week story keeps one screen pinned while the days scroll past.
- **Product screens:** short loops of real-looking work, only while visible.
- **Feedback:** buttons press in (scale 0.98), menus fade and drop 6px.
- **Easing:** `cubic-bezier(.16, 1, .3, 1)`. Feedback 120 to 150ms, state changes 300 to 450ms, entrances up to 1s.
- **Reduced motion:** no movement and no loops. Screens show their finished state.

## Accessibility

- Text contrast at least 4.5:1 on its background.
- Visible focus rings (periwinkle on navy, accent blue on light).
- Real buttons and links, keyboard support for the menu and role tabs.
- Product screens are labelled as illustrations with made-up data.

# WorkChronix website prototype

A clickable prototype of the WorkChronix marketing website: home page, a modules overview, one page per module, AI and integrations, access and security, sign in, and book a demo.

**This is a prototype.**

- Every name, number and record in the product screens is made up.
- Nothing is connected to a live system. The sign-in and demo forms do not send anything.
- The copy is a draft and still needs review.
- Search engines are asked not to index it (`robots.txt` and a `noindex` tag).

## What is in it

| Page | File |
|---|---|
| Home | `docs/index.html` |
| All modules | `docs/modules/index.html` |
| One page per module (TimeSync, Leave Management, Expenses & Claims, Mini HR, Projects & Profitability, Performance, TalentSync, IT Helpdesk) | `docs/modules/<module>.html` |
| AI and integrations | `docs/ai.html` |
| Access and security | `docs/access.html` |
| Sign in | `docs/sign-in.html` |
| Book a demo | `docs/demo.html` |

IT Helpdesk is shown as "Coming soon".

## Motion

- The product screens are drawn in HTML and animate with made-up data: a timesheet filling in, a leave request being approved, a claim moving to paid, and so on.
- Each screen only runs while it is on screen.
- The home page has a scroll story: one working week, Monday to Friday.
- People who have asked their device for reduced motion get the finished screens with no movement.

## Editing

The pages are generated from `src/` by a small Node script with no dependencies.

```
node build.mjs
```

| Folder | What |
|---|---|
| `src/data.mjs` | Module content: names, promises, features, flows, roles |
| `src/site.mjs` | Page templates |
| `src/vignettes.mjs` | The animated product screens |
| `src/icons.mjs` | The icon set |
| `assets/` | Stylesheet, script, favicons |
| `docs/` | The built site, served by GitHub Pages |

To preview locally, serve `docs/` with any static server, for example `python -m http.server --directory docs`.

See [DESIGN.md](DESIGN.md) for colours, type and motion rules.

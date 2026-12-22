# Design Direction: `portfolio-tonimurfid.vercel.app`

## Design Read and Dials
- **Read:** Portfolio of an AI/ML engineer and medical imaging researcher, for technical recruiters and academic PIs. Swiss-technical, with the evidence itself as the visual material.
- **Dial:** `ENERGY 3 / RHYTHM 4 / MOTION 1`
- **Thesis:** Real measurements carry the page. No illustration, texture, or effect stands in for them.

## What Changed in Wave 3 and Why
The previous version was clean but flat: a 960px column, six sections sharing one label-left, text-right row, and the strongest results set in 12px mono.

- **Grid:** 1280px shell on 12 columns. Each section has its own composition, chosen for its content.
- **Hero:** The full name sets the width of the page. The photo uses its native landscape framing. One sentence states the value, and `View work` is the primary action. Each headline result links to the section that supports it.
- **Selected Work:** Sticky title and domain filter beside the project list. The lead project has its own panel; major projects are open rows; Krowten and Noventis sit last in a compact pair.
- **Experience:** A timeline drawn to scale shows which roles overlapped and links to each entry. Dates are parsed from `EXPERIENCES`, so it cannot drift from the text. Older roles show one point, with the rest behind a disclosure.
- **Research:** One dark band, like a radiograph viewing room, marks the shift from industry to academic evidence. It holds the only chart: balanced accuracy drops by institution, from `DOMAIN_SHIFT`.
- **Education, Competitions, Stack:** GPA and the 1st place win lead at display size; other awards follow by result. Skills are scannable lists instead of comma runs.
- **Contact:** Inline validation messages, focus moves to the first invalid field, and a failed send keeps the message.

## Decision Log
- **Palette:** White (`#FFFFFF`), slate band (`#F1F5F9`), ink (`#0F172A`), muted (`#475569`), control border (`#64748B`), clinical teal (`#0F766E`). On ink: muted (`#CBD5E1`), border (`#94A3B8`), teal (`#7CC4BB`). `#E2E8F0` and `#334155` are decorative rules only.
- **Accent:** Teal marks results, status, and interaction. Nothing else.
- **Typography:** `Bricolage Grotesque` for display and key results, `IBM Plex Sans` for text and controls, `IBM Plex Mono` for dates, counts, and chart values only.
- **Tracking:** Display sizes stop at -0.03em. Tighter values make the "rfid" and "afii" in the name collide.
- **Rules:** 2px ink opens a primary group, 1px control border separates peers.
- **No eyebrows, section numbers, middle dots, or decorative arrows.** Data keeps ASCII `->` and `+/-`; `typeset()` renders them as "to" and "±".
- **Surfaces:** Flat and square. No shadows for depth, no blur, no gradients.
- **Motion:** Hover, focus, and press states, plus chart bars that draw along their axis on scroll (CSS only, off under reduced motion, static where unsupported).

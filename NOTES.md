# One-Star Earth: An Alien's Verdict — entry notes

## The entry (194 characters, 2 sentences)

> The gravity is set to 'crushing' and cannot be adjusted at the front desk. I came for a relaxing orbit and spent the whole trip holding my own skeleton up — one star, would not reincarnate here.

Gate: /output/entry.txt must be UTF-8 text, 1–250 characters, not only
whitespace. Measured with node: 194 characters, 2 sentences. Pass.

## Drafts considered (all measured with node)

- D1 gravity (194c) — WINNER. "The gravity is set to 'crushing' and
  cannot be adjusted at the front desk. I came for a relaxing orbit and
  spent the whole trip holding my own skeleton up — one star, would not
  reincarnate here."
- D2 cooking (180c) — raw ingredients + instructions, "had to cook it
  myself". Clear but leans on an overused trope.
- D3 breathing (176c) — twenty thousand breaths a day, "manual lungs".
  Odd, reads more like a philosophical rant than a hotel complaint.
- D4 sleep (172c) — unconscious a third of the stay, charged full
  price. Sharp hotel framing, but the concept is a bit tired.
- D5 languages (141c) — 7,000 languages, "got a philosophy lecture".
  Specific and relatable; the punchline feels slightly forced.
- D6 timezones (192c) — sun keeps moving, "'Tuesday' means three
  different things". Clever, concrete; lacks a killer punchline.
- D7 queues (175c) — lines for everything. Cliché tourist gripe.
- D8 rain (185c) — water falls from the sky + Wi-Fi password secret.
  Two unrelated grievances, no single focus.
- D9 gravity2 (201c) — same premise as D1, weaker wording ("fell
  over", "shrugs", "can't fix the floor").
- D10 wifi (161c) — signal dies outside the lobby. Generic tech
  review, weakest alien voice.
- D11 sleep2 (164c) — flat beds, sun switched off, "got a rooster".
  Scattered, no single punchy focus.
- D12 food2 (166c) — food arrives alive, then dead, then on fire;
  "it tried to eat me first". Vivid and absurd; second place.

## Advisor reviews

- Groq (openai/gpt-oss-120b) ranked D1 first: "Hits the hotel-like
  'front-desk' gag hard, gives a vivid, absurd physical pain
  ('holding my own skeleton up'), and ends with a crisp one-star
  verdict." D12 second, D6 third.
- OpenRouter (nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free)
  also picked gravity (A) as the winner: "vivid complaint about
  unadjustable crushing gravity turns a basic hotel feature into a
  deadly inconvenience, making the humor and specificity striking."

Both advisors independently picked the same winner.

## Why this line wins (judge analysis)

1. One-star review, alien tourist: the voice is a traveller filing a
   complaint — front desk, "relaxing orbit", "reincarnate" — unmistakably
   an off-world guest, not a generic Earth gripe.
2. Fresh-eyes grievance: gravity is treated as a hotel amenity with a
   setting ("crushing") that the front desk cannot adjust — human life
   as strange hospitality, exactly what the brief asks for.
3. Specific + funny: one grievance only, and the pain is physical and
   absurd — an entire holiday spent holding your own skeleton up. The
   verdict ("one star, would not reincarnate here") is crisp and lands
   the alien voice: a tourist who would have to die to come back, and
   still refuses.

## Files

- `entry.txt` — the entry (194 characters, 2 sentences).
- `main.ts` — copies `entry.txt` to `/output/entry.txt`
  (honours `MAKEFUN_OUTPUT_DIR` when set); deterministic.
- `README.md` — make.fun badges (required for submit).
- `LICENSE` — MIT. `package.json` — type module.
- `.makefun/owner.json` — payout wallet claim file.
- `NOTES.md` — this file.

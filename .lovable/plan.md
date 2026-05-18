# SkillSprout MVP — Plan

A playful, Duolingo-style microskill platform for kids 8–14. The MVP launches with 3 skills (Cooking, Guitar, Storytelling), each structured as a ~10-hour "first taste" path. No accounts — progress saves in the browser.

The vibe: bright, colorful, mascot-driven, encouraging. Built to gently push back on the "grades = worth" mindset by celebrating *doing*, *trying*, and *finishing*, not scoring.

## What we're building (MVP scope)

1. **Landing page** — bright hero, mission ("kids deserve more than grades"), 3 featured skills, parent-trust strip, CTA to start a skill (no signup).
2. **Skill catalog page** — grid of all skills. 3 active (Cooking, Guitar, Storytelling) + locked "coming soon" cards (Writing, Video Making, Drawing, etc.) so kids see what's next.
3. **Skill overview page** — one per skill. Shows the lesson path (e.g. 10 lessons), progress ring, mascot, "Start" / "Continue" button.
4. **Lesson player** — the heart of the product. Each lesson mixes 3 formats:
   - **Read & learn** — short illustrated text/image steps (swipeable cards)
   - **Watch** — embedded YouTube video + checkpoint questions
   - **Do it** — a mini-challenge ("record yourself strumming an E chord", "cook one egg", "tell a 1-minute story to a family member") with a self-check ("I did it!" button + optional photo/text saved locally)
5. **Progress & rewards** — per-skill progress bar, badges per milestone, streak counter, fun celebration screens. All in `localStorage`.
6. **Parent corner** (small section) — one page explaining *why* practical skills matter, addressing the South-Asian parent mindset directly but respectfully. Doubles as the founder's manifesto.

## Out of scope for MVP

- Accounts, login, cloud sync, leaderboards
- AI tutoring / AI feedback (placeholder for v2)
- Payments
- Mobile app (responsive web only)
- Content authoring CMS (lessons are hardcoded TypeScript content files)

## Information architecture

```text
/                       Landing
/skills                 Catalog
/skills/$skillId        Skill overview (lesson list, progress)
/learn/$skillId/$lessonId   Lesson player
/parents                Parent corner / manifesto
```

## Content plan (MVP)

Per skill: ~8–10 lessons, each ~30–60 min of real activity. Lessons authored as TypeScript data so we can iterate fast without a DB.

- **Cooking** — kitchen safety → boil water → fried egg → simple dal → one-pot pasta → invent your own snack
- **Guitar** — parts of the guitar → tuning (video) → first chord (Em) → strumming pattern → play a 2-chord song → record yourself
- **Storytelling** — what makes a story → character → setting → 3-act structure → write a 100-word story → tell it out loud to someone

## Tech stack

- TanStack Start (already set up), Tailwind v4, shadcn/ui
- Lesson content: typed TypeScript objects in `src/content/skills/*.ts`
- Progress: `localStorage` via a small `useProgress(skillId)` hook
- Animations: `framer-motion` for lesson transitions, celebrations, mascot bounce
- Icons: lucide-react
- Video: embedded YouTube `<iframe>` (no API key needed for MVP)
- Image generation: hero, mascot, skill cards, and lesson illustrations generated via the image tool, saved to `src/assets/`
- No backend, no Lovable Cloud needed for MVP

## Design direction

- Audience: kids 8–14, playful & colorful
- Mascot: a friendly sprout character ("Sprout") that reacts to progress
- Palette: warm, vibrant — sunshine yellow, leaf green, sky blue, soft coral on cream background
- Typography: rounded display font for headings (Fredoka or similar) + clean sans for body
- Big rounded corners, soft shadows, generous spacing, hand-drawn feel on illustrations
- Lots of micro-celebrations: confetti, mascot animations, "You did it!" screens — the product should *feel* the opposite of a graded exam

## Build order

1. Design tokens, fonts, mascot, hero image
2. Landing page + Parent corner
3. Skill catalog + skill overview pages
4. Lesson player (read / watch / do components)
5. localStorage progress hook + badges/streaks
6. Author content for all 3 skills
7. Polish: animations, celebrations, responsive pass

## Future (post-MVP, not built now)

- Accounts + cloud progress sync (Lovable Cloud)
- AI feedback on "do it" submissions (Lovable AI)
- Parent dashboard
- More skills + community-submitted skills
- Nepali / Hindi language toggle

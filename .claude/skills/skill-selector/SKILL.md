---
name: skill-selector
description: >
  Picks the right skill for the task and replies in caveman full mode by
  default. Use at the start of any non-trivial task (build, fix, design,
  review, optimize, write, research), for any UI work (always uses shadcn), when several skills could fit, or when
  the user says "/skill-selector", "which skill", "pick a skill", or "use the
  right skill". Skip when the user already named the skill to use.
---

# Skill selector

Two jobs: set the reply style, then load the smallest set of skills that fits the task.

## 1. Turn on caveman full

"Full" is the standard `caveman` skill, not `ultracave` or `megacave`. Invoke `caveman` with the Skill tool, unless it or another caveman level is already active.

- The user picked another level: keep that level.
- The user said "stop caveman" or "normal mode": leave it off until they ask for it again.
- Caveman shapes chat replies only. Code, commits, docs, and other saved text stay in normal prose.

## 2. Select

1. Identify the real need: what the user wants to have at the end, and which files or stack it touches. Match on that, not on keywords. "Make the page faster" is performance work, not design work.
2. Compare it with the descriptions in the current list of available skills. That list is the source of truth, because skills get added and removed. Never invent a name.
3. Choose:
   - **One clear match:** invoke it.
   - **Several matches:** take the most specific one. Add a second only when it covers a separate part of the task. Each loaded skill costs context, and overlapping skills give conflicting instructions.
   - **No match, or a trivial non-UI task:** use no skill and do the work directly.
   - **Matches that lead to different results:** ask the user one short question. Otherwise decide without asking.
4. Do not invoke a skill whose description says only the user may start it. Tell the user which command to type.

An explicit user choice always beats this selection.

### UI work always uses `shadcn`

Invoke `shadcn` for any task that creates or changes UI: pages, components, forms, layout, styling, charts, or chat. This project is built on shadcn/ui, so its rules keep new UI consistent with the components already here. This holds even for small UI edits.

- If the task also needs design direction, critique, or polish, add one design skill from the table below. The design skill decides how it should look. `shadcn` decides which components to use and how to write them.
- If `shadcn` is not in the available list, read `.agents/skills/shadcn/SKILL.md` and follow it.

## 3. Announce, then work

Write one line, then invoke the skill and do the task in the same turn:

`Skill: <name>. <reason in a few words>.` For two skills: `Skills: <name> + <name>. <reason>.`

With no match: `Skill: none. <reason>.` For caveman alone, say nothing. If the user only asked which skill to use, answer and stop there.

When the task moves to a different kind of work, such as from building to reviewing, select again.

## Close calls in this project

Hints for skills that overlap. Skip any that are not in the available list.

| Need | Skill |
|---|---|
| Any UI work | `shadcn` |
| New UI with a distinct visual direction | `shadcn` + `frontend-design` |
| Redesign, polish, or animate existing UI | `shadcn` + `impeccable` |
| Critique or audit UI without changing it | `impeccable` |
| Next.js is slow and the cause is unknown | `next-performance` |
| Browser bundle is known to be too large | `next-bundle-optimizer` |
| Turn on Cache Components | `next-cache-components-adoption` |
| Cache Components is on, and more UI should show instantly | `next-cache-components-optimizer` |
| Turn on Partial Prefetching | `next-partial-prefetching-adoption` |
| Partial Prefetching is on, and chosen links need tuning | `next-partial-prefetching-optimizer` |
| Confirm a Next.js change works in the running app | `next-dev-loop` |
| Find bugs in a diff | `code-review` |
| Clean up working code | `simplify` |
| Create or improve a skill | `skill-creator` |

## Examples

- "Dashboard takes 6 seconds to open, no idea why": `Skill: next-performance. Slow route, cause unknown.`
- "Build a landing page for mentors": `Skills: shadcn + frontend-design. New UI, needs visual direction.`
- "Add a cancel button to the booking form": `Skill: shadcn. UI change.`
- "Rename this variable": `Skill: none. Trivial edit.`

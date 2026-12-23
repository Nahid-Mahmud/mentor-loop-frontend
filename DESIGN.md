---
version: alpha
name: MentorLoop
description: Calm, clear course enrollment UI with a white canvas, deep teal actions, and soft tints for status and category.
colors:
  primary: "#0f6b63"
  primary-deep: "#0a524c"
  primary-soft: "#e3f2ef"
  on-primary: "#ffffff"
  canvas: "#ffffff"
  surface: "#f6f8f7"
  ink: "#17211f"
  muted: "#586562"
  hairline: "#e1e7e5"
  field-border: "#7d8b88"
  destructive: "#b42318"
  status-pending: "#fdf0cc"
  on-status-pending: "#734a00"
  status-paid: "#dcf3e2"
  on-status-paid: "#1b5e33"
  status-completed: "#deebfb"
  on-status-completed: "#1d4e89"
  status-cancelled: "#ebeeed"
  on-status-cancelled: "#4b5654"
  category-lavender: "#e9e4f7"
  on-category-lavender: "#4a3a7a"
  category-rose: "#fbe3ea"
  on-category-rose: "#83284a"
  category-peach: "#fde8da"
  on-category-peach: "#7c3a12"
  category-aqua: "#dbf1f3"
  on-category-aqua: "#155560"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "4.8px"
  md: "6.4px"
  lg: "8px"
  xl: "11.2px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "64px"
  section-lg: "96px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 16px"
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "40px"
    padding: "0 12px"
  card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "16px"
  table-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "12px 16px"
  table-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: "12px 16px"
  nav-item-active:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
  badge-pending:
    backgroundColor: "{colors.status-pending}"
    textColor: "{colors.on-status-pending}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-paid:
    backgroundColor: "{colors.status-paid}"
    textColor: "{colors.on-status-paid}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-completed:
    backgroundColor: "{colors.status-completed}"
    textColor: "{colors.on-status-completed}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-cancelled:
    backgroundColor: "{colors.status-cancelled}"
    textColor: "{colors.on-status-cancelled}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  category-lavender:
    backgroundColor: "{colors.category-lavender}"
    textColor: "{colors.on-category-lavender}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  category-rose:
    backgroundColor: "{colors.category-rose}"
    textColor: "{colors.on-category-rose}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  category-peach:
    backgroundColor: "{colors.category-peach}"
    textColor: "{colors.on-category-peach}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  category-aqua:
    backgroundColor: "{colors.category-aqua}"
    textColor: "{colors.on-category-aqua}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
---

# Design System: MentorLoop

## Overview

MentorLoop should feel like a well-kept course catalog: quiet, easy to scan, and honest about what is available. Pages are white, text is dark, and one deep teal marks the next action. Soft tints carry meaning, not decoration.

The structure borrows from Notion: thin borders, rectangular buttons, pastel labels and tidy tables. MentorLoop leaves out Notion's purple, navy hero, sticky-note art and pricing tiers.

This file is the target for the UI. Update it if the code deliberately moves away from it.

**Key characteristics:**

- One teal action color on white and pale grey-green surfaces
- Price, seats left, level and instructor visible before any click
- Borders separate content; shadows are only for things that float
- The same components on public pages and in all three dashboards

## Colors

- **Primary** (`primary`): main buttons, links, focus rings and selected controls. `primary-deep` is the hover and pressed color. `primary-soft` marks the current menu item.
- **Neutrals:** `canvas` for pages and cards, `surface` for table headers and quiet bands, `ink` for main text, `muted` for supporting text, `hairline` for dividers and card borders. `field-border` is darker so that empty form fields are easy to see.
- **Destructive** (`destructive`): errors, and actions that delete, block or cancel.

### Enrollment status

| Status | Background | Text |
| --- | --- | --- |
| Pending | `status-pending` | `on-status-pending` |
| Paid | `status-paid` | `on-status-paid` |
| Completed | `status-completed` | `on-status-completed` |
| Cancelled | `status-cancelled` | `on-status-cancelled` |

### Course category

There are four category tints: lavender, rose, peach and aqua. Give each category one tint, define the pairing in a single place in the code, and use it everywhere. The tint also fills the image area when a course has no image.

**The One Action Rule.** Each view has one solid teal button at most. Repeated actions in cards and table rows use the outline style.

**The Color Plus Word Rule.** Color never carries meaning alone. Every status and category shows its name.

## Typography

Geist is the only typeface. Hierarchy comes from size and weight.

| Role | Use | On mobile |
| --- | --- | --- |
| Display | Home page heading only | 2.25rem |
| Headline | Page titles and home page sections | 1.5rem |
| Title | Card titles, dialog titles, form sections | Same |
| Body | Course descriptions, reviews, form fields | Same |
| Body small | Tables, card details, help text | Same |
| Label | Buttons, field labels, menu items | Same |
| Caption | Badges and category labels | Same |

- Keep long text to about 65 characters per line.
- Use tabular numbers for prices, seats, dates and totals, so columns line up.
- Write headings and buttons in sentence case.

## Layout

- **Container:** 1200px maximum. Side padding is 16px on mobile, 24px on tablet and 32px on desktop.
- **Course grid:** 1 column on mobile, 2 from 640px, 3 from 1024px, with a 24px gap.
- **Course details:** one column on mobile. From 1024px, the content sits beside a 360px enroll card that stays in view while scrolling.
- **Dashboards:** sidebar and content from 768px. The content fills the full width, without the 1200px maximum. Below that, the sidebar becomes a drawer.
- **Forms:** login and register are one column, 400px wide at most. The course form fills the dashboard: one column on small screens, and from 1280px a second 360px column with category, price and the save button, which stays in view while scrolling.
- **Spacing:** 8px between related items, 16px inside cards, 24px between groups. Home page sections use 64px on mobile and 96px on desktop.

Check every page at 375px, 768px and 1280px. The page itself never scrolls sideways; wide tables scroll inside their own box.

## Elevation & Depth

Pages, cards and tables are flat, with a 1px `hairline` border. Only floating layers have a shadow.

| Layer | Shadow |
| --- | --- |
| Menus, selects, popovers | `0 4px 12px rgb(23 33 31 / 0.10)` |
| Dialogs, mobile drawer | `0 16px 48px rgb(23 33 31 / 0.18)` |

## Shapes

Buttons and fields use `lg`. Cards, tables and dialogs use `xl`. Category labels use `sm`. Only status badges and avatars are fully round, which keeps a status from looking like a button.

These values come from the shadcn radius scale with `--radius` set to `0.5rem`.

## Components

Build with the shadcn components in `src/components/ui`, and **never edit the files in that folder**. When the whole site needs a different look, change a theme token in `src/app/globals.css`, or wrap the component once in `src/components/shared` and use the wrapper everywhere. `LinkButton` is an example.

### Logo

The mark is one white line on a teal square: an "M" whose middle crosses over into a loop. Use the `Logo` component, which puts the mark beside the name. Do not recolor, stretch or outline it. The same drawing is in `src/app/icon.svg`, `favicon.ico` and `apple-icon.png`, so change them together.

### Buttons

- **Primary:** the main action, such as "Enroll", "Pay" or "Save course".
- **Outline:** secondary and repeated actions, such as "View course" or "Edit".
- **Ghost:** icon buttons and low-priority actions.
- **Destructive:** the confirm button inside a dialog. The button that opens the dialog uses outline or ghost.

The standard height is 40px. Table actions may be 32px on desktop. On touch screens, every target is at least 44px.

- **Focus:** a 3px teal ring on every control.
- **Loading:** disable the button, show a spinner, and keep a label such as "Saving".
- **Disabled:** when the reason is not obvious, state it next to the button.

### Course card

Show details in this order: image, category, title, instructor, level, live platform with start date, price, seats left, then an outline "View details" button. Limit titles to two lines, and line up price and seats at the bottom of every card in a row. The button's link covers the whole card, so a card is one tab stop. On hover the card border changes to `field-border`. The Enroll button appears only on the course page.

### My course card

A student's own course on the "My courses" page. Show category, title, instructor, enrollment status and the next live session, then the action for that status: "Pay now" and "Cancel", "Join session", or "Review course". The title link covers the card and opens the course's own dashboard page with the session schedule. Amounts and transaction IDs appear only on the "Transactions" page.

### Seats left

Show the real number as plain text, such as "4 of 20 seats left". When none remain, show "Full" and disable Enroll. Do not use red, countdowns or phrases such as "Hurry".

### Enroll card

Price comes first, then seats left, then the button, then the live platform with the start date. The full schedule is in the page content, and every time is shown with its time zone.

| Situation | Button | Message |
| --- | --- | --- |
| Seats available | Enroll | Seats left |
| Course full | Disabled "Full" | "This course has no seats left." |
| Payment pending | Pay now | "Your enrollment is waiting for payment." |
| Already enrolled | Go to your course | "You are enrolled in this course." |

### Forms

Put the label above the field and help text below it. An error replaces the help text, uses the destructive color, and says how to fix the problem. Keep what the user typed after a failed submit.

### Tables

Use a `surface` header, `hairline` row dividers and no zebra stripes. Align text left and numbers right. Keep row actions in the last column. Dashboard totals appear above the table as plain cards with a label and a number.

### Navigation

- **Public:** a white 64px bar with a bottom border. It becomes a menu drawer on mobile.
- **Dashboard:** a sidebar with only the current role's links. The active link uses `primary-soft` with `primary-deep` text.

### Loading, empty and error states

- **Loading:** skeletons shaped like the final content.
- **Empty:** say what is missing and give one next step, such as "No courses match your search" with "Clear filters".
- **Error:** say what failed and offer "Try again".
- **After an action:** confirm with a toast. Payment results get a full page with the status and the next step.

### Charts

Use teal for a single series. Label both axes, and show exact values in the tooltip.

### Motion

Keep transitions between 150ms and 200ms, for hover, menus and dialogs only. Turn off movement when the user prefers reduced motion.

## Theme tokens

Values for `src/app/globals.css`. Variables not listed keep their current values. The dark values cover the brand colors only; status and category tints need dark versions before a dark mode toggle ships.

```css
:root {
  --background: #ffffff;
  --foreground: #17211f;
  --card: #ffffff;
  --card-foreground: #17211f;
  --popover: #ffffff;
  --popover-foreground: #17211f;
  --primary: #0f6b63;
  --primary-deep: #0a524c;
  --primary-foreground: #ffffff;
  --secondary: #f6f8f7;
  --secondary-foreground: #17211f;
  --muted: #f6f8f7;
  --muted-foreground: #586562;
  --accent: #e3f2ef;
  --accent-foreground: #0a524c;
  --destructive: #b42318;
  --border: #e1e7e5;
  --input: #7d8b88;
  --ring: #0f6b63;
  --chart-1: #0f6b63;
  --radius: 0.5rem;
  --sidebar: #f6f8f7;
  --sidebar-foreground: #17211f;
  --sidebar-primary: #0f6b63;
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: #e3f2ef;
  --sidebar-accent-foreground: #0a524c;
  --sidebar-border: #e1e7e5;
  --sidebar-ring: #0f6b63;
  --status-pending: #fdf0cc;
  --status-pending-foreground: #734a00;
  --status-paid: #dcf3e2;
  --status-paid-foreground: #1b5e33;
  --status-completed: #deebfb;
  --status-completed-foreground: #1d4e89;
  --status-cancelled: #ebeeed;
  --status-cancelled-foreground: #4b5654;
  --category-lavender: #e9e4f7;
  --category-lavender-foreground: #4a3a7a;
  --category-rose: #fbe3ea;
  --category-rose-foreground: #83284a;
  --category-peach: #fde8da;
  --category-peach-foreground: #7c3a12;
  --category-aqua: #dbf1f3;
  --category-aqua-foreground: #155560;
}

.dark {
  --primary: #5cc4b8;
  --primary-deep: #7dd3c8;
  --primary-foreground: #06201d;
  --ring: #5cc4b8;
  --chart-1: #5cc4b8;
  --sidebar-primary: #5cc4b8;
  --sidebar-primary-foreground: #06201d;
  --sidebar-ring: #5cc4b8;
}
```

In the `@theme inline` block, set `--font-sans` to `var(--font-geist-sans)` so that Geist loads.

## Do's and Don'ts

### Do

- **Do** show price, seats left, level and instructor wherever a course appears for browsing.
- **Do** use the same badge for a status on every page and for every role.
- **Do** ask for confirmation before deleting, cancelling, blocking or changing a role.
- **Do** use the terms "course", "enroll", "instructor", "student" and "seats".

### Don't

- **Don't** invent ratings, learner counts, testimonials or partner logos.
- **Don't** use teal for large backgrounds or paragraphs of text.
- **Don't** use category tints for status, or status tints for categories.
- **Don't** add gradients, glow effects or decorative illustrations.
- **Don't** put cards inside cards.

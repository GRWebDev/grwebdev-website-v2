---
name: GRWebDev
description: A learner-first community site for Grand Rapids web people.
colors:
  stage-black: "oklch(from var(--gray-100) l c h)"
  signal-red: "oklch(from var(--red-500) l c h)"
  room-light: "oklch(from var(--gray-1000) l c h)"
  charcoal-shadow: "oklch(from var(--gray-700) l c h)"
  header-divider: "oklch(from var(--gray-900) l c h)"
  footer-red-wash: "oklch(from var(--red-950) l c h / 0.075)"
typography:
  display:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "clamp(0.875em, 2.625cqi + 0.25em, 2.375em)"
    fontWeight: 300
    lineHeight: "2cap"
    fontVariation: "\"wght\" 300, \"wdth\" 75"
  hero:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "calc(2em + 1.5em * var(--fluid-font-progress))"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "calc(2 / 3 * 2em + 1 / 3 * 2em * var(--fluid-font-progress))"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "calc(2 / 3 * 1.5em + 1 / 3 * 1.5em * var(--fluid-font-progress))"
    fontWeight: 700
    lineHeight: 1.5
  subheading:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "calc(2 / 3 * 1.17em + 1 / 3 * 1.17em * var(--fluid-font-progress))"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "0.875em"
    fontWeight: 400
  nav:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  nav-wide:
    fontFamily: "\"Open Sans Variable\", sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0"
spacing:
  hairline: "1px"
  xs: "0.5rem"
  sm: "0.75em"
  md: "1em"
  lg: "2ch"
  xl: "3em"
  cap: "1cap"
components:
  nav-link:
    textColor: "{colors.stage-black}"
    typography: "{typography.nav}"
    padding: "0 1em"
  nav-link-wide:
    textColor: "{colors.stage-black}"
    typography: "{typography.nav-wide}"
    padding: "0"
  donate-link:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.room-light}"
    rounded: "{rounded.none}"
    padding: "0.35em calc(0.667em + 0.333em * var(--fluid-font-progress))"
  navigation-disclosure:
    backgroundColor: "{colors.room-light}"
    textColor: "{colors.stage-black}"
    rounded: "{rounded.none}"
  event-flyer:
    rounded: "{rounded.none}"
    width: "100%"
  person-list-item:
    typography: "{typography.body}"
    padding: "0"
  black-red-section:
    backgroundColor: "{colors.stage-black}"
    textColor: "{colors.room-light}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
---

# Design System: GRWebDev

<!-- impeccable:design-map -->
Name: GRWebDev
Colors: primary: stage-black oklch(from var(--gray-100) l c h); secondary: signal-red oklch(from var(--red-500) l c h); neutral: room-light oklch(from var(--gray-1000) l c h) (+3 more in the sidecar)
Fonts: Open Sans Variable (display, hero, headline, title, subheading, body, small, nav, nav-wide)
Type sizes: display clamp(0.875em, 2.625cqi + 0.25em, 2.375em), hero calc(2em + 1.5em * var(--fluid-font-progress)), headline calc(2 / 3 * 2em + 1 / 3 * 2em * var(--fluid-font-progress)) (+6 more in the frontmatter)
Spacing: hairline 1px, xs 0.5rem, sm 0.75em, md 1em, lg 2ch, xl 3em, cap 1cap
Radius: none 0
North Star: "Community Bulletin Board"
Rules:
- The Signal, Not Wallpaper Rule. Signal Red should point at important structure or energy.
- The Room Stays Open Rule. Dark sections must preserve enough Room Light contrast for newcomers scanning logistics, names, dates, and links.
- The One Family Rule. Use Open Sans throughout unless there is a deliberate brand reason to add another family.
- The Plain Invitation Rule. Typography should sound and look like people inviting people.
- The Available Space Rule. Keep component reflow tied to the container that owns the content.
- The Flat Bulletin Rule. Do not add card shadows to make lists feel designed.
Elevation:
- Header lift: The sticky header separates scrolling content with 0 -0.5em 0.5em 0.5em var(--gray-700) and a thin lower divider.
- Disclosure lift: The open navigation panel uses 0 0.4em 0.45em oklch(from var(--gray-100) l c h / 0.2).
- Footer tint: The footer uses the frontmatter red wash over its light surface, not an additional elevation layer.
Do:
- Use real community artifacts: event flyers, board photos, sponsor logos, venue maps, and organization details.
- Keep dates, names, locations, and next steps readable independently of images or third-party scripts.
- Preserve the Stage Black, Signal Red, and Room Light relationship.
- Use the outdent grid and component-owned container queries for responsive composition.
- Preserve keyboard focus, native disclosure behavior, reduced-motion handling, and no-script access.
Components (13): Header, Events, Sponsor rows, About, Footer, Navigation and donation, Skip navigation, Homepage hero, Navigation link, Donation campaign fallback, Native navigation disclosure, Event link caption, Stacked board title
Map: src/styles/
Map: src/styles/color.css
Full: .impeccable/design-full.md (read a section when you need its detail)

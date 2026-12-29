# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

GRWebDev primarily serves learners and newcomers who want a welcoming way into the Grand Rapids web community. The audience also includes working developers, tech enthusiasts, students, creatives, speakers, sponsors, organizers, and community partners who want to meet people, share knowledge, and support local web work.

Visitors are often trying to answer practical questions quickly: what is happening next, whether they will feel welcome there, where to go, who is involved, and how to support the group.

## Product Purpose

GRWebDev exists to open friendly, approachable spaces where people can learn, present, discuss web development, and connect with the local community.

The website should make events easy to discover, make the group feel human and accessible, explain the organization clearly, and give sponsors or supporters a confident path to participate. Success looks like more people feeling comfortable showing up, returning, speaking, volunteering, or sponsoring.

## Positioning

The site is the public home of the Grand Rapids Web Development Group. It connects the group's actual events, organizers, sponsors, and local venues in one place. Event listings link to Meetup for attendance details and registration.

## Operating Context

Visitors use the homepage and Events page to find the next gathering, read its logistics, and continue to Meetup. Board, Sponsors, and About pages explain who runs and supports the group and where gatherings take place. Donations use Givebutter.

Maintainers import published Meetup events and light and dark flyers with `npm run update:events`, then commit the resulting content. The importer removes events and matching flyers that are at least six months old. The static site rebuilds daily through GitHub Pages deployment so upcoming and recent event selection follows the local event date.

## Capabilities and Constraints

Event names, dates, times, time zones, and locations must be readable independently of flyer images. Verify logistics against the specific Meetup listing or flyer rather than inferring them from a recurring event name.

Keep navigation usable without JavaScript and retain the donation campaign link when Givebutter cannot load. Suggest changes to the Givebutter widget only after verifying that a newer widget fixes the specific issue. Third-party widget styling is not a native site component specification.

## Brand Personality

Community. Belonging. Space.

The brand should feel welcoming, local, inclusive, practical, and alive. It should make technical topics feel approachable without flattening the group into generic meetup branding. The voice should be direct, warm, and lightly informal, with enough confidence to feel organized and trustworthy.

## Anti-references

The site should not feel corporate. Avoid polished enterprise sameness, stock-photo professionalism, investor-deck language, generic SaaS sections, sterile tech conference aesthetics, and anything that makes newcomers feel like they need credentials before they belong.

Avoid visual and copy patterns that imply exclusivity, insider status, hustle culture, or a narrow definition of who counts as a developer.

## Product Principles

Show people the room before asking them to enter.

Make the next step obvious, whether that step is attending an event, finding a location, learning about the board, or supporting the group.

Keep the local community visible. Sponsors, board members, venues, event flyers, and real names should feel like part of the brand, not administrative extras.

Let technical confidence coexist with warmth. The site can be structured and precise while still feeling open to beginners.

Prefer plain language over institutional language. The site should sound like people inviting people, not a committee publishing a brochure.

## Evidence on Hand

- `src/content/Events/` and `src/assets/event-flyers/` contain published event listings and Meetup flyers.
- `src/content/Board/`, `src/content/Sponsors/`, and `src/assets/` contain organizer biographies, sponsor details, portraits, logos, and community imagery.
- `src/pages/about/index.astro` records addresses, venue notes, and maps. Each event's Meetup page remains the source for its current logistics.
- `README.md` documents event imports, deployment, and validation. Existing unit and browser tests cover event dates, imported details, navigation, donation fallbacks, responsive media, and enlarged text.
- `docs/audits/` contains prior UI findings and supporting assets. These records and tests provide evidence about implementation behavior, not proof of complete accessibility conformance.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Support reduced motion preferences, keyboard-friendly navigation, visible focus states, semantic page structure, and color contrast that does not rely on red and black alone.

Design decisions should consider newcomers, people attending alone, people with different levels of technical confidence, and people who need clear logistical information before choosing to show up.

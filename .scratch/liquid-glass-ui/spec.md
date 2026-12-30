# Liquid Glass for Mobile Navigation and About Cards

Status: ready-for-agent

## Problem Statement

The mobile navigation and the four cards below the About section currently use basic translucent surfaces. The visitor wants a more refined liquid glass appearance that feels consistent with the portfolio's light and dark themes while keeping the content easy to read.

## Solution

Give the mobile navigation and all four About cards a subtle liquid glass appearance. Use translucent surfaces, background blur, a soft highlight, and a light border treatment. Keep the effect legible in both themes and across screen sizes. Preserve the cards' existing tilt interaction and do not add a cursor- or touch-following reflection.

## User Stories

1. As a portfolio visitor, I want the mobile navigation to have a liquid glass appearance, so that it feels more polished.
2. As a mobile visitor, I want to see the content behind the navigation softly blurred, so that the navigation feels layered above the page.
3. As a mobile visitor, I want the navigation surface to remain distinct from the page, so that its links are easy to find while scrolling.
4. As a mobile visitor, I want the active section to remain clearly highlighted, so that I can tell where I am in the portfolio.
5. As a mobile visitor, I want all navigation icons to remain legible, so that I can use the menu without guessing what each icon means.
6. As a keyboard user, I want the navigation links to retain their existing focus and activation behavior, so that I can move through the page without a pointer.
7. As a visitor, I want the four About cards to share the same glass treatment, so that the section looks visually consistent.
8. As a visitor, I want the cards to keep their content readable over the page background, so that the glass effect does not obscure the services.
9. As a visitor on a narrow screen, I want the glass styling to fit the cards without clipping their contents, so that the section remains usable on mobile.
10. As a visitor on a wide screen, I want the same glass styling on the cards, so that the section has a consistent appearance across devices.
11. As a visitor using the light theme, I want the glass surfaces and highlights to contrast with the page, so that their boundaries remain visible.
12. As a visitor using the dark theme, I want the glass surfaces and highlights to remain subtle, so that they do not overpower the content.
13. As a visitor, I want the existing card tilt interaction to remain, so that the cards continue to respond to pointer movement as they do today.
14. As a visitor, I want the glass reflections to stay static, so that they do not distract from reading or compete with the existing tilt.
15. As a visitor, I want the navigation and cards to retain their existing layout and behavior, so that the visual refinement does not change how I use the portfolio.

## Implementation Decisions

- Apply a subtle, static liquid glass appearance to the mobile navigation and the four cards in the About section.
- Use translucent surfaces, background blur, a soft highlight, and a light border treatment to create the glass appearance.
- Keep the glass treatment compatible with the existing light and dark theme color palette.
- Apply the card treatment at all screen widths.
- Preserve the current active navigation indication, card content, gradient border, and tilt interaction.
- Do not add cursor- or touch-following reflections or other new motion.

## Testing Decisions

- Evaluate rendered behavior at the page level, focusing on the visible navigation and cards rather than implementation details.
- Review the mobile navigation and all four cards at mobile and desktop widths in both light and dark themes.
- Confirm that card text and icons remain readable and the active navigation state remains recognizable.
- Keep the review seam at the rendered portfolio page; no new test seam is needed for this visual change.
- The repository has component tests using Vitest and Testing Library, but no existing visual regression test precedent was identified for these surfaces.

## Out of Scope

- Changing navigation targets, section tracking, card content, or the number of cards.
- Adding pointer- or touch-driven glass motion.
- Applying the glass effect to other portfolio surfaces.
- Reworking the site's theme palette or card tilt behavior.

## Further Notes

- The mobile navigation is shown only at mobile widths.
- The About cards already use a gradient border and tilt interaction; both remain part of the presentation.

# Light and Dark Theme Switch

Status: ready-for-agent

## Problem Statement

The portfolio needs a visitor-controlled light and dark appearance. Its social icons also need enough contrast in light mode, and the mobile header should expose language and theme controls without adding the theme switch to the bottom navigation.

## Solution

Provide a site-wide light and dark theme, initialize it from the device preference, and remember manual selections. Restore the original palette anchors for dark mode and use a cool white and indigo palette for light mode. Keep the social icons visible in light mode and keep company logo tiles light in the experience timeline.

Palette anchors:

- Dark: navy `#0A0F1C` base and indigo `#6366F1` accent, with the original slate text colors.
- Light: cool white `#F8FAFC` base and indigo `#4F46E5` accent, with dark slate text.

## User Stories

1. As a first-time visitor, I want the portfolio to follow my device's light or dark preference, so that it matches the appearance I already use.
2. As a visitor, I want to switch between light and dark themes, so that I can choose the appearance that feels comfortable to me.
3. As a returning visitor, I want my selected theme remembered, so that I do not need to choose it again on later visits.
4. As a visitor who has not made a manual choice, I want theme changes on my device to update the portfolio, so that its appearance remains in sync.
5. As a mobile visitor, I want the theme control beside the language control in the top bar, so that both settings are easy to reach.
6. As a mobile visitor, I want the bottom navigation reserved for page navigation, so that it remains focused on moving through the portfolio.
7. As an English-speaking visitor, I want the language control to show `EN`, so that I can identify the active language and switch from the same control.
8. As a Brazilian Portuguese-speaking visitor, I want the language control to show `BR`, so that I can identify the active language and switch from the same control.
9. As a visitor using light mode, I want the social icons to contrast with the header, so that I can see and use them.
10. As a visitor using dark mode, I want company logo tiles in the experience timeline to stay light, so that the logos remain legible.
11. As a visitor using either theme, I want page text, surfaces, forms, cards, and navigation to follow the active palette, so that the interface feels consistent.
12. As a visitor using either theme, I want gradients and animated canvas particles to follow the active palette, so that decorative effects fit the page.
13. As a keyboard or assistive-technology user, I want localized labels for the language and theme controls, so that their actions are clear without relying on icons or color.

## Implementation Decisions

- Keep one site-wide theme provider with the current theme and a toggle action.
- Store a manual theme choice in browser local storage and use the device preference until a manual choice exists.
- Set the document root's theme attribute before hydration from the saved choice or device preference, then update it when the theme changes.
- Use explicit light and dark CSS token sets for backgrounds, surfaces, accents, text, borders, gradients, and canvas particle color.
- Use the original dark anchors `#0A0F1C` and `#6366F1`. Use `#F8FAFC` and `#4F46E5` as the light anchors.
- Show sun and moon icons for the theme control, with only the icon for the active theme visible.
- Keep the theme control in the top navigation on desktop and mobile. Keep the bottom mobile navigation for section links.
- Replace the two flag buttons with a single language button that displays `EN` or `BR` and switches between English and Brazilian Portuguese.
- Localize the language and theme control labels and tooltips through the existing language context.
- Apply a dark filter to the light-mode social icon images and keep experience company logo tiles on a fixed light background.
- Use the theme provider and toggle as the behavior test seam. Review CSS palette tokens for the selected colors.

## Testing Decisions

- Test public provider behavior through a consumer component, not internal state implementation.
- Cover device preference initialization, saved-choice restoration, toggle behavior, persistence, and the document root theme attribute.
- Use the existing Vitest and Testing Library setup, consistent with current repository tests in the library modules.
- Check the palette token values directly for the agreed light and dark anchors.

## Out of Scope

- Additional themes or visitor-selectable palette variants.
- Per-section theme settings or visitor customization of colors.
- Changing the portfolio content or the company and social brand artwork.

## Further Notes

- The site supports English and Brazilian Portuguese.
- The mobile theme control belongs in the top bar next to the active-language abbreviation.

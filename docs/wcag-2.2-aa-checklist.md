# WCAG 2.2 AA Checklist

This checklist defines accessibility guardrails for this project and is aligned to WCAG 2.2 AA priorities for a marketing SPA.

## Keyboard and Focus

- Every interactive element must be reachable by keyboard only.
- Focus must remain visible with sufficient contrast.
- A skip link must move focus to the main content area.
- Fixed headers must not hide focused or in-page target content.
- Mobile navigation must be fully keyboard-operable.

## Semantics and Structure

- Use semantic landmarks: header, nav, main, and footer.
- Keep heading hierarchy consistent and meaningful.
- Use real controls for interactions: button, link, input, select, textarea.
- Associate form labels and controls with `htmlFor` and `id`.
- Group related controls with `fieldset` and `legend`.

## Forms and Error Handling

- Required fields must be identified in markup.
- Errors must be announced with programmatic associations (`aria-invalid`, `aria-describedby`).
- Validation feedback must be available to assistive technologies (`aria-live` where useful).
- Placeholder text must never replace labels.

## Visual Accessibility

- Text and UI components must meet WCAG AA contrast thresholds.
- Touch targets should be at least 24x24 CSS px where applicable.
- Reduced-motion preference must disable non-essential animation and smooth scrolling.
- State changes should not rely on color alone.

## Content and Media

- Images must have accurate `alt` text unless decorative.
- Decorative icons must be hidden from assistive technologies (`aria-hidden`).
- Links must point to real destinations; avoid placeholder links.
- Link purpose should be clear from text alone or context.

## Verification Routine

Run these checks on every release candidate:

1. `pnpm run lint`
2. `pnpm run fmt:check`
3. `pnpm run build`
4. `pnpm run a11y:check`

Then perform manual QA:

- Keyboard-only walkthrough (desktop and mobile viewport)
- Screen reader smoke test (landmarks, headings, form fields, errors)
- Lighthouse accessibility audit

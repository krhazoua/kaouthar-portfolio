# Awards frame removal audit

The legacy green image frame styles are now explicitly neutralized within `.achievements` only. The text-only Awards section remains unchanged in content and layout, while any residual image container, border, shadow, padding, or background cannot render inside the section.

Desktop and mobile captures show no green image frame, no residual image space, no overlap, and no page-level horizontal overflow. Other sections and their images remain unchanged. TypeScript and the production build passed.

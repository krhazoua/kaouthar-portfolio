# Award tooltip audit

The tooltip text “Voir sur LinkedIn” is rendered only inside linked award rows. It appears on hover and keyboard focus, uses a compact absolute position so the row geometry does not move, and is hidden on touch-only devices. The JNITI row remains without a link and without a tooltip.

Desktop and mobile captures preserve the Awards composition and text readability. TypeScript and the production build passed.

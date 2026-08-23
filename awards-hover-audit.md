# Awards hover audit

A subtle hover treatment was added only to `.achievements .award-copy`: award titles transition to the existing green accent with a restrained glow, while descriptions shift slightly toward white. The effect uses color and text-shadow only, so no layout dimensions or positions move. It is limited to devices that support hover and respects the existing reduced-motion rule.

Desktop and mobile captures preserve the Awards composition, spacing, typography, and text. TypeScript and the production build passed.

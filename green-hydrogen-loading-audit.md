# Green Hydrogen Camp image loading audit

The asset is `pasted_file_NH3PQa_image_a15be003.png`, with native dimensions 1080×896. Its existing responsive WebP variants are available at 480w, 800w and 1080w. Direct delivery measurements showed approximately 67.9 KB for the 480w WebP, 147.8 KB for the 800w WebP, 194.8 KB for the 1080w WebP, versus approximately 1.04 MB for the PNG fallback.

The Green Hydrogen Camp gallery image is now marked priority through the existing `ResponsiveImage` pipeline. It therefore uses the browser’s responsive WebP source but no longer waits for lazy-loading when the page is rendered. Width, height, aspect ratio, object-fit, gallery geometry and all visible content remain unchanged.

Desktop and mobile screenshots preserve the same composition and image proportions. TypeScript and the production build passed.

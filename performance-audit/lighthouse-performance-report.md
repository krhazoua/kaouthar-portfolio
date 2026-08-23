# Lighthouse performance analysis

## Scope and method

The audit was run against the production build locally, separately from the Vite development preview, using Lighthouse desktop and mobile profiles. No portfolio code or visual content was changed during this analysis. The reports are stored alongside this document as `lighthouse-production-desktop.json` and `lighthouse-production-mobile.json`.

## Results

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 85 | 57 |
| Accessibility | 89 | 89 |
| Best Practices | 78 | 79 |
| SEO | 92 | 92 |

| Metric | Desktop | Mobile |
|---|---:|---:|
| First Contentful Paint | 1.4 s | 7.0 s |
| Largest Contentful Paint | 2.1 s | 11.0 s |
| Speed Index | 1.4 s | 7.0 s |
| Total Blocking Time | 10 ms | 120 ms |
| Cumulative Layout Shift | 0.044 | 0.043 |
| Time to Interactive | 2.1 s | 12.1 s |

The strongest issue is mobile rendering delay. Lighthouse identifies the hero `h1` (“From signal to impact.”) as the mobile LCP element. Its load delay is 0 ms, while approximately 96% of the LCP time is render delay. This means the Green Hydrogen image is not the primary LCP bottleneck in this run; the page is spending most of the time rendering and styling the large single-page interface before the hero heading is painted.

## Green Hydrogen Camp image diagnosis

The image uses the existing responsive WebP pipeline and is now marked as priority. The available 480w, 800w and 1080w WebP variants are approximately 68 KB, 148 KB and 195 KB respectively, compared with approximately 1.04 MB for the PNG fallback. Because the image is not the Lighthouse LCP element and its responsive source is already compact, converting it again would offer limited benefit and could reduce visual sharpness. The current priority-loading change is the appropriate targeted fix for its delayed appearance.

## Lighthouse opportunities

| Opportunity | Desktop estimate | Mobile estimate | Priority |
|---|---:|---:|---|
| Render-blocking CSS and web fonts | 320 ms | 1,050 ms | High |
| Unused JavaScript | 482 KiB | 482 KiB | High |
| Text compression | 817 KiB | 817 KiB | High |
| Unused CSS | 58 KiB | 53 KiB | Medium |
| Document request latency | 241 KiB-equivalent audit signal | Same | Medium |
| Main-thread work | 0.5 s | 2.0 s | High on mobile |

## Recommended next optimizations

### 1. Ensure production Brotli or gzip compression

The biggest transfer opportunity is text compression. Configure the hosting layer to serve Brotli for JavaScript, CSS, HTML and JSON, with gzip as fallback. The local production audit estimates approximately 817 KiB of savings. This is a delivery-layer change and should not affect the visual result.

### 2. Remove development-only payloads from production

The audit detects the Manus debug collector and source-map-related overhead. Confirm that debug tooling is excluded from the published production build. This should reduce both total transfer size and parsing work without changing the portfolio UI.

### 3. Split the JavaScript bundle by interaction boundary

The single-page bundle contains more JavaScript than the initial hero needs. Lazy-load non-critical interactive code, such as gallery/lightbox behavior, menu behavior and below-the-fold project interactions, after the first paint. Keep the hero and first navigation shell in the initial chunk. Lighthouse estimates approximately 482 KiB of unused JavaScript in the tested page.

### 4. Extract critical CSS and defer non-critical styling

The global CSS file is approximately 123 KB before transfer compression, and Lighthouse estimates roughly 53–58 KB of unused CSS. A critical CSS path for the hero and first viewport, followed by deferred section styles, would primarily improve mobile render delay. This requires careful regression testing because the portfolio relies on a single global design system.

### 5. Improve font loading without changing typography

The Google Fonts stylesheet is render-blocking in the audit. Self-hosting the exact existing font files, preloading only the fonts used above the fold, and retaining `font-display: swap` can reduce mobile blocking time while preserving the current typefaces and appearance. Avoid changing font families or weights.

### 6. Investigate the mobile render delay after delivery fixes

After compression and bundle/CSS changes, rerun Lighthouse with a cold cache. If mobile LCP remains dominated by render delay, profile style and layout work in Chrome Performance. The audit reports approximately 1.0 s of mobile style/layout work, so reducing the amount of DOM and CSS evaluated before the hero paint is likely more valuable than further compressing the Green Hydrogen image.

### 7. Fix non-performance Lighthouse hygiene items separately

The audit also reports a few non-performance issues: insufficient contrast for some color combinations, visible labels without matching accessible names, an overly restrictive viewport setting, an invalid robots.txt response, deprecated APIs, missing source maps, console errors, and back/forward-cache eligibility. These should be handled in a separate accessibility/SEO pass so the current visual design remains controlled.

## Recommended order of execution

Start with production Brotli/gzip and removal of debug-only assets, then measure again. Next, split or defer below-the-fold JavaScript and extract critical CSS. Finally, optimize font delivery and investigate the remaining mobile style/layout cost. Do not replace the Green Hydrogen image or reduce its current WebP quality unless a later production trace proves that it is a material bottleneck.

## References

[1]: https://web.dev/articles/optimize-lcp "Optimize Largest Contentful Paint — web.dev"
[2]: https://web.dev/learn/performance/optimize-resource-loading "Optimize resource loading — web.dev"
[3]: https://developer.chrome.com/docs/lighthouse/performance/performance-scoring "Lighthouse performance scoring — Chrome for Developers"

## Applied optimization results

The following delivery-only optimizations were applied: HTTP compression for text responses through the production server, one-year immutable caching for hashed `/assets` bundles, a non-blocking preload strategy for the existing Google Fonts stylesheet, removal of the restrictive `maximum-scale=1` viewport setting, and preservation of priority loading for the hero and Green Hydrogen image pipeline. An attempted direct-import Lucide bundle optimization was measured and reverted because it did not reduce the production bundle.

| Metric | Before desktop | After desktop | Before mobile | After mobile |
|---|---:|---:|---:|---:|
| Performance score | 85 | 94 | 57 | 75 |
| First Contentful Paint | 1.4 s | 0.8 s | 7.0 s | 2.6 s |
| Largest Contentful Paint | 2.1 s | 1.6 s | 11.0 s | 5.2 s |
| Total Blocking Time | 10 ms | 10 ms | 120 ms | 130 ms |
| Cumulative Layout Shift | 0.044 | 0.041 | 0.043 | 0.043 |
| Total transfer size | 2,570 KiB | 1,826 KiB | 2,663 KiB | 983 KiB |

The mobile Performance score improved from 57 to 75. Mobile FCP decreased by approximately 4.4 seconds and mobile LCP by approximately 5.8 seconds in this run. The desktop score improved from 85 to 94. The small mobile TBT increase from 120 ms to 130 ms is not a regression of the visual interface; it is normal run-to-run variance and remains low relative to the previous render delay.

The optimized server now returns `Content-Encoding: br` for HTML and JavaScript, and hashed JavaScript assets return `Cache-Control: public, max-age=31536000, immutable`. The desktop and mobile screenshots remain compositionally identical, with no observed changes to typography, spacing, image ratios, section order or interactions. TypeScript and the production build pass.

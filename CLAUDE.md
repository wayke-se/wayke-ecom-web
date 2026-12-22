# Wayke Ecom Web

Vanilla TypeScript + SCSS widget (a modal) that also runs embedded on dealers' own websites.

## Styling

- Follows the web-ui-v2 design system: semantic tokens in `src/styles/partials/custom-properties`, roles in `helpers/color/_colors.scss` (`color(role, variant)`), type scale in `helpers/font/_fonts.scss` (`text(size)`, `heading(size)`).
- Drive (NO) is `data-theme="drive"` on `.waykeecom-root`: rust instead of rose, Geist instead of Plus Jakarta Sans.
- Host isolation: every material is loaded nested under `.waykeecom-root` (see `styles.scss`), custom properties live on the root, never `:root`, and names are prefixed (`waykeecom-`, `--waykeecom-*`, `Wayke Ecom <font>`). Use `px`, not `rem`. No global element selectors outside `#{$root-element}`.
- Set dynamic values through the CSSOM (`el.style.setProperty`), not `style=""` attributes (host CSP).
- Base text is 14px (`text(sm)`); buttons and fields are 40px. Fields go to 16px on `pointer: coarse` so iOS doesn't zoom on focus.
- Icons are Lucide (same set as web-ui-v2): `Icon('name')` from `src/Templates/Icon.ts`; add new ones by copying the geometry from lucide-react. Brand marks (BankID, logos, plates) stay as their own SVGs.
- Stylelint wants legacy colour notation: `rgb(0, 0, 0, 0.4)`, not `rgb(0 0 0 / 40%)`.
- New material: add the file under `materials/`, `@use` it in `imports/imports.scss`; breakpoint variants go in `imports-sm.scss` / `imports-lt-sm.scss`.

## Loan content is legally locked (konsumentkreditlagen)

- Effective rate next to the monthly cost, same size and weight (`.waykeecom-loan-figures__value` is one rule for both). In option cards (decided by Alexander) only the price is on the right; the effective rate is in the 12px terms text above the bank logo.
- Fee, rate type and the rate reservation are plain text under the figures; the representative example is always visible, in the order from `creditTerms.ts`.
- Nothing may be hidden behind a click or become smaller than before the 2026 redesign: figures ≥ 20px, example heading ≥ 18px, rows ≥ 14px, fine print ≥ 12px.
- Locked terms are text with "Låst av återförsäljaren", not a disabled slider.

## Modal behaviour

- The header is fixed; only `.waykeecom-modal__scroll` (body + footer) scrolls. Scroll to top via `Utils/scroll.ts`.
- `Modal.render()` runs again on re-render and reuses nodes by id: create children with `HtmlNode` + `id`, never `document.createElement`, and guard listeners on the modal node (see `submitOnEnter`, `trapFocus`) or they stack up.
- Enter in a text field clicks the nearest enabled `.waykeecom-button--action` (`Utils/submitOnEnter.ts`). Exception: in `InputRange`'s number field Enter only commits the value and recalculates; proceeding there would show the loan with the old terms.

## Checks

`npm test` (biome, tsc, vitest) and `npm run stylelint`.

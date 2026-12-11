# AGENTS.md: restaurant website template (Next.js)

Restaurant website for a brasserie, bistro or bar, with a menu, opening hours and table booking, as a Next.js 16 App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animations plus a small motion kit. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter` (the CSS and the motion kit read them), and every other `data-8b-*` attribute. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The interactive parts in `components/ui/` and the selectors they and the scenes use:
  - `NavBar.tsx` (header state on scroll, phone menu): `.nav__toggle` `.nav__menu` `.nav__close`
  - `OpeningSection.tsx` (sets `data-loop` on the section while the hero is on screen): `.op__hero`
  - `ContactForm.tsx`: `.ct__form` `.ct__done`
  - scene scripts in `lib/motion/scenes.js`: `.dy__pin` `.dy__track` (day), `.mk__spread` `.mk__print` (market), `.ft__mark` (footer)
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Ombrelle` is 8, `Two menus` is 9, `Ombrelle moments` is 16, `Noon to midnight` is 16, `The brasserie card` is 18, `This morning` is 12, `After five` is 10, `Book a table` is 12.
- The plan of the house in terrace is HTML and CSS (circles and outlines), not an image: change the number of parasols in the markup; the grid holds four per row and they open one after another in markup order.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f8f7f3 (page background), `--color-2` #141412 (text, buttons, rules), `--color-3` #999b69 (olive: story field, aperitivo panel, phone menu), `--color-4` #1c1d15 (night: bar, footer, the day track's end), `--color-5` #5c5e33 (dark olive parasol stripes), `--color-6` #5b5b55 (warm grey descriptions and captions), `--color-7` #2c3019 (parasol shadow over photos), `--color-8` #f0a64a (amber light warming the hero photo); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a table buttons and links in the hero (`Opening.tsx`), the nav (`ui/NavBar.tsx`), the footer and "Ask about the back room" in `Terrace.tsx`: now `#contact`; owner's target: your booking page (OpenTable, Resy, TheFork, SevenRooms), or keep the on-page form.
- "Explore the menus" in `Opening.tsx` and the Menu links in the nav and footer: now `#carte`; owner's target: a menu PDF or menu page if you publish one, or keep the on-page menu.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `contact`, `date`, `time`, `guests`, `area`, `note`) sends nothing: it checks the fields and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Ombrelle (any letter case), the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (23, Unsplash: opening 3, moments 6, day 5, carte 1, market 5, bar 2, terrace 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Name and place: "14 Linden Square" (opening, phone menu, contact, footer, title and description); Linden Square also in the about text.
- Opening hours: "noon to midnight, daily" / "12:00-00:00" (opening, phone menu, day, contact, footer, title and description); kitchen 12:00-15:00 and 19:30-23:00, bar 17:00-00:00 (opening captions, carte note, contact); the five service times in day; "Last orders at the bar 23:45" (footer); the booking time slots in the form.
- Prices: every dish and drink price in carte (7-36) and bar (5-14), and "Prices in euros, service included" (carte note).
- The menu itself: dish names and ingredients in carte, bar and day (e.g. Oysters No. 3, sole meunière, Ombrelle spritz), and the allergens note.
- Seating: twelve parasols, terrace 48 seats April to October, room 60 seats, counter 14 stools without booking, back room up to 20 guests (terrace); "Tables for up to eight", half the terrace and the counter kept for walk-ins (contact); guests 1-8 in the form.
- Suppliers and sourcing: deliveries "before seven", night boats from the harbour, a farm forty minutes inland, a lemon grove on the coast, the bakery two streets away, clams raked on the bay (market); "the fish that came in at dawn" (opening).
- History: "began as six tables and two parasols on Linden Square" (about); "a regular since the first summer" (reviews).
- Reviews: Marta, Jonas, Clara and their quotes (reviews) are invented.
- Service promise: "We confirm every booking by phone or email within the hour" (contact hint and the thank-you message).
- Contacts replaced with placeholders: table@ombrelle.example and +44 20 0000 0000 (contact, footer).
- Copyright "© 2026 Ombrelle Brasserie & Bar" (footer).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay; on phones the footer still links Menu, the day, Terrace and Book a table, but not Home or About.
- The day track pins the section and scrolls sideways only in browsers with CSS scroll-driven animations and with motion allowed; elsewhere (Firefox today, or reduced motion) the five services sit in a static strip.
- Some counts are fixed in the CSS: the two lines of "Two menus" and the two photos under it in opening, and the three heading lines in about, each have their own rule, so an added line or photo stays still; the colour stops of the day ground are set for five services.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Ombrelle left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `neutral` #f8f7f3, `primary` or `on-surface` #141412, `olive` #999b69, `night` #1c1d15, `olive-dark` #5c5e33, `caption` #5b5b55, `parasol-shadow` #2c3019, `amber-light` #f0a64a. Fonts: `font-schibsted-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.

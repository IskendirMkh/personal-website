# AGENTS.md — working rules for this project

## Scope

Static, multi-language personal portfolio for Iskendir Makhanbet
(Information Systems student, KBTU, Almaty). Six HTML pages sharing one
stylesheet and two JavaScript files.

## Hard rules

1. **No frameworks, no npm packages, no build step, no backend.** Only plain
   HTML, CSS and vanilla JavaScript. Pages must work by opening the `.html`
   files directly in a browser.
2. **No secrets.** Never commit or embed API keys, tokens, passwords or any
   credentials.
3. **No personal data beyond the agreed content.** Only the facts already on
   the site: name, university, school, subjects, interests, activities,
   projects, plans, email `iskendir.makhanbet@gmail.com` and GitHub
   `https://github.com/IskendirMkh`. Never add phone numbers, addresses,
   grades or photos of the person.
4. **Keep all three languages in sync.** Any new text must be added to the
   Kazakh (kk), Russian (ru) and English (en) dictionaries in `js/i18n.js`
   in the same change. Never hardcode user-visible strings in HTML or JS.
5. **Client-side only behaviour.** The contact form must stay client-side
   (`mailto:` link). Do not add a server, PHP scripts, or third-party
   trackers, cookies or analytics.

## Conventions

- Texts live only in `js/i18n.js`; HTML marks text with `data-i18n="key"`
  and `data-i18n-aria-label="key"` for aria-labels. Page titles use
  `data-title-key` on `<html>`; meta descriptions are keyed by page in
  `I18N_META_KEY_BY_PAGE`.
- Language choice is stored in `localStorage` under `site-lang`; default is
  English. Switching updates all text, `<title>`, meta description and
  `<html lang>`.
- Encoding is UTF-8; Kazakh text must render correctly everywhere.
- Styling belongs in `css/style.css` only. Behaviour belongs in `js/main.js`.
- Each page uses its own keys (`education.intro`, `projects.intro` ...);
  never reuse another page's key for a subtitle.
- Headings follow the page structure (h1, then h2); size is set with classes.
- After changing CSS or JS, raise `?v=N` in all HTML files.
- `404.html` must keep absolute paths (`/css/...`, `/js/...`).

## Acceptance criteria

- Every page loads correctly when opened as a local `.html` file (no console
  errors, no failed relative links).
- Header shows navigation to all six pages plus the language switcher
  (Қазақша / Русский / English); footer matches across pages.
- Switching a language instantly updates all visible text, the tab title,
  the meta description and `<html lang>`, and the choice survives a reload.
- Site is usable at 320px width: the mobile menu button opens and closes the
  navigation; layout has no horizontal scrolling.
- Keyboard-only users can reach every control; skip link and focus outlines
  are visible; aria-labels exist on the language switcher and menu button.
- Animations are disabled for users with `prefers-reduced-motion: reduce`.
- Contact form: empty or invalid fields show clear error messages in the
  current language; a valid submission opens the visitor's email app with
  the message prefilled.
- Facts on the site match the agreed content exactly; no invented awards,
  employers or contact details.

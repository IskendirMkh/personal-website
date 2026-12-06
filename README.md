# Iskendir Makhanbet — Personal Portfolio

A static, multi-language personal portfolio website for Iskendir Makhanbet,
3rd-year Information Systems student at Kazakh-British Technical University
(KBTU), Almaty.

**Live site:** https://iskendir-makhanbet.freedev.app (InfinityFree, HTTPS)

The first version was generated with Bolt.new from one prompt and committed
unchanged. Every later commit is a fix or improvement found by review and
testing (translations, mobile header, wrong subtitle, heading order, 404 page,
agentic code review).

Built with plain HTML, CSS and vanilla JavaScript. No frameworks, no npm
packages, no build step, no backend. Works by opening the `.html` files
directly.

## Pages

| File            | Purpose                                        |
|-----------------|------------------------------------------------|
| `index.html`    | Home: short intro and quick links              |
| `education.html`| Schools, university and completed subjects     |
| `about.html`    | Interests, activities and goals (no awards yet)|
| `projects.html` | Three projects with statuses                   |
| `plans.html`    | USA trip in 2027 and internship plans          |
| `contact.html`  | Email/GitHub links, contact form, privacy note |
| `404.html`      | Friendly "page not found" page (3 languages)   |

## File structure

```
.
├── index.html
├── education.html
├── about.html
├── projects.html
├── plans.html
├── contact.html
├── 404.html           # Error page, uses absolute paths (/css, /js)
├── .htaccess          # UTF-8 charset, ErrorDocument 404, no folder listing
├── docs/
│   └── diagrams.md    # Mermaid sources: sitemap, sequence, components
├── LICENSE
├── css/
│   └── style.css      # All styles, pastel theme, responsive
└── js/
    ├── i18n.js        # Translation dictionary (kk, ru, en)
    └── main.js        # Language switching, menu, form validation
```

## Languages

- Kazakh (kk), Russian (ru), English (en).
- All texts live in the dictionary in `js/i18n.js`; HTML elements reference
  them with `data-i18n="key"` (and `data-i18n-aria-label` for aria-labels).
- Switching a language updates all visible text, the page `<title>`, the meta
  description and `<html lang>`.
- The choice is remembered in `localStorage` (key `site-lang`); the default
  is English.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploy to InfinityFree

1. Log in to the InfinityFree client area and open the control panel for your
   hosting account.
2. Open **File Manager** (FTP also works with FileZilla if you prefer).
3. Navigate to the `htdocs` folder.
4. Upload every file and folder from this project, keeping the structure:
   the seven `.html` files, `.htaccess`, plus the `css/` and `js/` folders.
   The easiest way is **Upload & Unzip** with a ZIP of these files.
5. Make sure `index.html` sits directly inside `htdocs`, not in a subfolder.
6. Visit your free domain — the home page should load.

Notes:

- InfinityFree static hosting serves these files as-is; the contact form opens
  the visitor's email app via a `mailto:` link, so no PHP or mail server is
  needed.
- If the site looks unstyled, check that `css/style.css` and the `js/` folder
  were uploaded to the same level as the HTML files.

## Accessibility and behaviour

- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1`
  per page, skip link, visible keyboard focus, aria-labels on the language
  switcher and menu button.
- Mobile menu button for small screens; fully responsive layout.
- Subtle fade-in animations that respect `prefers-reduced-motion`.
- Privacy: the site stores only the language choice in localStorage, uses no
  cookies or tracking, and does not publish phone, address or grades.

## Caching

CSS and JS links carry a version (`style.css?v=6`). Raise the number in all
HTML files on every release, otherwise browsers and the free host keep old
files and new translation keys appear as English fallback text.

## Known limitations

- The contact form does not send mail from the server (the free plan has no
  PHP mail). It opens the visitor's mail app; the email address is also shown
  as a fallback.
- InfinityFree adds an anti-bot redirect (`?i=1`) on the first visit.
- A new free domain can take up to 72 hours to resolve everywhere.

## License

Code (HTML, CSS, JavaScript) is released under the MIT License, see
`LICENSE`. The personal texts about Iskendir Makhanbet are not covered by the
MIT License and may not be reused without permission. No third-party
libraries, fonts, images or icons are included: fonts are system fonts
(Segoe UI, Georgia) and the favicon is an inline SVG made for this site.

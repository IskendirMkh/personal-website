# Diagrams (Mermaid source)

GitHub renders these blocks as diagrams.

## Sitemap

```mermaid
flowchart TD
    H[Home index.html] --> E[Education]
    H --> A[About]
    H --> P[Projects]
    H --> PL[Plans]
    H --> C[Contact]
    P -.-> GH[(GitHub repo smart-campus-room-checker)]
    C -.-> M[(Visitor mail app via mailto)]
    X[Any unknown URL] --> N[404.html]
    N --> H
```

## Sequence: switching the language

```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Browser page
    participant M as main.js
    participant D as i18n.js (I18N)
    participant S as localStorage

    V->>B: Click "Қазақша"
    B->>M: click event (data-lang-button="kk")
    M->>S: setItem("site-lang", "kk")
    M->>D: read I18N.kk
    D-->>M: dictionary
    M->>B: replace text of every [data-i18n] element
    M->>B: update aria-labels, title, meta description
    M->>B: set <html lang="kk">, mark button aria-pressed
    V->>B: Open another page
    B->>M: DOMContentLoaded
    M->>S: getItem("site-lang")
    S-->>M: "kk"
    M->>B: translate page to Kazakh
```

## Components

```mermaid
flowchart LR
    subgraph Host[InfinityFree htdocs over HTTPS]
        HT[.htaccess<br/>UTF-8, ErrorDocument 404]
        subgraph Pages[7 HTML pages]
            P1[index / education / about<br/>projects / plans / contact / 404]
        end
        CSS[css/style.css<br/>layout, theme, breakpoints]
        I18N[js/i18n.js<br/>I18N kk/ru/en + meta keys]
        MAIN[js/main.js<br/>translatePage, setLang,<br/>initMenu, initContactForm, initReveal]
    end
    P1 --> CSS
    P1 --> I18N
    P1 --> MAIN
    MAIN --> I18N
    MAIN --> LS[(localStorage site-lang)]
    MAIN --> MT[(mailto: link)]
```

# URBAN GUJARAT — UI/UX REDESIGN
## PHASE 1: RESEARCH, WEBSITE AUDIT & DESIGN PLANNING

**Prepared by:** Senior UI/UX Designer, UX Researcher & Digital Product Strategist  
**Target Platform:** [https://urbangujarat.com/public/](https://urbangujarat.com/public/)  
**Project Phase:** Phase 1 — Research & Planning Only (No Code / No Figma Yet)  

---

## 1. PROJECT OVERVIEW

**Project Name:** Urban Gujarat — Modern Digital News Platform  
**Objective:** Completely redesign the existing Urban Gujarat digital news platform with a modern, premium, editorial-grade, and user-friendly interface while preserving its original brand identity (`Urban Gujarat`, tagline *"હિમ્મત અમારી • ધબકાર તમારો"*, and brand red accent `#E53935`), Gujarati news audience, hyper-local Anand/Kheda focus, and core functionality.

**Workflow Roadmap:**
- **Phase 1:** Research, Website Audit & Design Planning *(Current Phase)*
- **Phase 2:** Figma UI/UX Design (Desktop, Laptop, Tablet, Mobile + Design System)
- **Phase 3:** React Development
- **Phase 4:** Testing & QA
- **Phase 5:** Vercel Deployment

---

## 2. EXISTING WEBSITE ANALYSIS

### Methodology & Verification Note
The live homepage at `https://urbangujarat.com/public/` was inspected via HTTP/HTML DOM extraction (`HTTP 200`, `38,682` bytes).
- **Verified:** Homepage HTML structure, `<title>` (`Urban Gujarat News`), stylesheets (`/public/assets/css/home.css?v=1.0.7`, RemixIcon `3.5.0`), navigation links, language switcher (`?lang=gu`, `?lang=en`, `?lang=hi`), E-Paper link (`/public/enewspaper`), section headings, and inline color tokens (`#e53935`, `#0b0b0b`, `#1a1a1a`, `#7e7e7e`, `#9e9e9e`, `#b0b0b0`, `#bdbdbd`, `#cfcfcf`, `#fff`).
- **Not Verified (Limitations):** Live interactive Chrome DevTools rendering, JavaScript runtime behavior of `?lang=en` / `?lang=hi` translation, `/public/enewspaper` PDF/image viewer internals, and individual article detail pages could not be visually rendered in a live browser session because Chrome remote debugging (`DevToolsActivePort`) was unavailable. These are clearly marked as unverified where referenced.

### 2.1 Verified Existing Functionality & Content Structure
1. **Header & Brand Identity:**
   - Displays the Urban Gujarat brand with the Gujarati tagline: **"હિમ્મત અમારી • ધબકાર તમારો"** (*Our Courage • Your Heartbeat*).
   - Uses a signature brand red (`#E53935`) paired with dark neutral surfaces (`#0B0B0B`, `#1A1A1A`) and white (`#FFFFFF`).
   - Top utility bar includes a **📰 E-Paper** link (`/public/enewspaper`) and a 3-language switcher: **ગુજ** (`?lang=gu`), **EN** (`?lang=en`), and **हिं** (`?lang=hi`).
2. **Navigation & District/Category Taxonomy:**
   - Primary navigation includes `Home`, `અર્બન ગુજરાત ખાસ` (Urban Gujarat Special), `ટૉપ ન્યૂઝ` (Top News), and `મારું ગુજરાત` (My Gujarat).
   - Extensive hyper-local coverage under Gujarat/Anand/Kheda, including: `અમદાવાદ`, `આંકલાવ`, `આણંદ`, `ઉમરેઠ`, `કપડવંજ`, `કરમસદ`, `ખંભાત`, `ખેડા`, `ગાંધીનગર`, `જામનગર`, `જૂનાગઢ`, `ડાકોર`, `તારાપુર`, `નડીઆદ`, `પેટલાદ`, `બનાસકાંઠા`, `બાકરોલ`, `બોરસદ`, `ભાવનગર`, `મહેમદવાદ`, `માતર`, `રાજકોટ`, `વડોદરા`, `વલ્લભ વિદ્યાનગર`, `સુરત`, `સોજિત્રા`.
   - Additional categories: `આધ્યાત્મિકતા` (Spirituality), `ધર્મ` (Religion), `ઈન્ડિયા` (India), `ભારત` (Bharat).
3. **Homepage Sections:**
   - **Featured / Top Stories:** Lead news cards with `<h3>` headlines.
   - **Anand (`આણંદ`) & Maru Gujarat (`મારુ ગુજરાત`):** Dedicated regional `<h2>` sections.
   - **Breaking News & Trending:** Dedicated `<h3>` blocks for real-time and popular stories.
4. **Footer:**
   - Organized into `Urban Gujarat` (brand info), `Quick Links`, and `Categories`.

### 2.2 Design Strengths
- **Strong Hyper-Local Identity:** Deep coverage of Anand, Kheda, Vallabh Vidyanagar, Nadiad, Karamsad, Borsad, and Petlad gives it a clear competitive moat over national portals.
- **Clear Brand Tagline & Accent:** `#E53935` red provides an unmistakable newsroom identity.
- **Multilingual Intent:** Presence of Gujarati, English, and Hindi switchers (`?lang=gu|en|hi`) and a dedicated E-Paper entry point.

### 2.3 UX Weaknesses & Opportunities
- **URL Structure (`/public/`):** Exposing `/public/` in the root URL looks like a raw Laravel/PHP deployment path rather than a clean editorial domain.
- **Navigation Overload:** Listing 25+ cities/talukas directly in the navigation hierarchy creates cognitive overload and clutter.
- **Typography & Script Rendering:** Relies on default system/CSS fonts without dedicated webfont optimization (e.g., `Noto Sans Gujarati`, `Inter`, `Noto Sans Devanagari`).
- **Redundant Categories:** Both `ઈન્ડિયા` and `ભારત` appear as separate categories, and `આધ્યાત્મિકતા` / `ધર્મ` overlap.
- **Semantic Hierarchy:** Section headings mix `<h2>` (`આણંદ`, `મારુ ગુજરાત`) and `<h3>` (`Breaking News`, `Trending`, article titles), weakening visual and accessibility hierarchy.

---

## 3. WEBSITE UX AUDIT

| Section | Existing Situation | Identified Problem | Proposed Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Header & Navigation** | 25+ city/taluka links alongside core categories | Cluttered navigation, high cognitive load, hard to scan on desktop & mobile | Consolidate into 6–7 top-level categories + a dedicated **District Selector** dropdown/drawer | **High** |
| **Visual Hierarchy** | Mixed `h2`/`h3` levels for sections and headlines | Weak distinction between lead story, breaking news, and regional blocks | Establish strict typographic scale: Hero Lead (`H1/H2`), Section Headers, Card Titles | **High** |
| **Typography** | No dedicated Gujarati/Devanagari webfont stack detected | Inconsistent rendering across Windows, Android, and iOS | Load `Noto Sans Gujarati`, `Inter` (EN), and `Noto Sans Devanagari` (HI) with proper line-height (`1.5–1.7`) | **High** |
| **Color Consistency** | `#E53935` red with dark `#0B0B0B`/`#1A1A1A` and `#FFF` | Dark/light contrast can feel heavy; accent red needs strict semantic rules | Use clean `#FFFFFF` / `#F8F9FA` editorial canvas, `#111827` ink, and reserve `#E53935` for Breaking/CTAs | **Medium** |
| **District Discoverability** | Talukas (Anklav, Umreth, Karamsad, etc.) mixed into flat category list | Users from Anand/Kheda must hunt through an alphabetical list | Group by **District** (Anand, Kheda, Ahmedabad, Vadodara, Surat, Rajkot) with taluka sub-filters | **High** |
| **Multilingual Experience** | `?lang=gu`, `?lang=en`, `?lang=hi` query links | Unclear active state; potential full-page reload friction | Build a clear pill/dropdown language switcher with persistent state and localized UI labels | **Medium** |
| **E-Paper Access** | Single `📰 E-Paper` link in top bar (`/public/enewspaper`) | Low visual prominence for regular E-Paper readers | Add a dedicated E-Paper header button + homepage promo banner with date/edition selector | **Medium** |
| **Category Taxonomy** | Overlapping `ઈન્ડિયા` & `ભારત`, `આધ્યાત્મિકતા` & `ધર્મ` | Duplicate/confusing content buckets | Merge overlapping categories into clean, mutually exclusive editorial verticals | **Low** |
| **URL & Routing** | `/public/` exposed in base URL | Unprofessional appearance and poor SEO/shareability | Clean root routing (`/`, `/district/anand`, `/article/:slug`, `/epaper`) | **Low** |

**Why These Matter to Users:**  
Local readers in Anand and Kheda want to reach their town's news in 1–2 clicks without wading through 25+ flat links. Proper Gujarati typography (`Noto Sans Gujarati`) directly improves reading comfort on mobile devices, where the majority of regional news consumption happens.

---

## 4. TARGET AUDIENCE & USER PERSONAS

### Target Audience Segments
1. **Gujarati-speaking local readers** seeking daily civic, weather, and community updates.
2. **Anand & Kheda district residents** (including Vallabh Vidyanagar, Nadiad, Borsad, Petlad, Khambhat).
3. **Students & young readers** (especially in educational hubs like Vallabh Vidyanagar) consuming news on mobile.
4. **National & international news readers** who want concise India/World updates in Gujarati/English/Hindi.
5. **Regular E-Paper readers** who prefer the structured, page-by-page newspaper reading habit.

### User Personas (Hypothetical Research Personas)

#### Persona 1: Rameshbhai Patel — Local Business Owner
- **Age:** 52 | **Occupation:** Hardware & Agri-Supply Shop Owner, Anand
- **Goals:** Stay updated on Anand/Kheda mandi rates, local municipality decisions, and Gujarat politics.
- **Needs:** Fast access to Anand district news and the daily E-Paper on his Android phone every morning.
- **Pain Points:** Too many cluttered links; small Gujarati text is hard to read without zooming.
- **Typical Usage:** Opens Urban Gujarat at 7:30 AM with tea; reads E-Paper and Anand local headlines for 10–15 minutes.

#### Persona 2: Priya Shah — University Student
- **Age:** 21 | **Occupation:** B.Tech Student, Vallabh Vidyanagar
- **Goals:** Quick updates on Gujarat university exams, tech/career news, and major national headlines.
- **Needs:** Clean mobile-first UI, fast search, dark/light readability, and easy WhatsApp sharing.
- **Pain Points:** Slow, cluttered news sites with confusing navigation and outdated layouts.
- **Typical Usage:** Clicks shared article links from WhatsApp/Instagram; browses Top News & Trending between lectures.

#### Persona 3: Jayesh Desai — NRI / Multilingual Reader
- **Age:** 38 | **Occupation:** IT Consultant (originally from Nadiad, living in Ahmedabad/abroad)
- **Goals:** Follow Kheda/Nadiad hometown news while also reading national/business news in English or Gujarati.
- **Needs:** Seamless switching between Gujarati and English, clean article layout, and reliable search.
- **Pain Points:** Broken or inconsistent language switching; hard to find specific past articles.
- **Typical Usage:** Visits 3–4 times a week on desktop/laptop; uses District Selector (Kheda) and Search.

---

## 5. COMPETITOR ANALYSIS

| Design Pillar | Divya Bhaskar (`divyabhaskar.co.in`) | BBC News (`bbc.com/news`) | The Indian Express (`indianexpress.com`) | Takeaway for Urban Gujarat |
| :--- | :--- | :--- | :--- | :--- |
| **Homepage Structure** | High-density 3-column grid; breaking ticker, local editions, video, widgets | Modular GEL grid; clear white space, lead story + supporting grid | Broadsheet-inspired multi-column grid with *Explained* & opinion blocks | Adopt BBC's clean modular whitespace + Divya Bhaskar's local edition prominence |
| **Navigation** | Sticky header + prominent city/district geo-selector + ePaper utility bar | Clean top-level categories + expandable drawer; minimal clutter | Customizable top bar + section-focused navigation | Use a clean 6–7 item top bar + dedicated **District Selector** |
| **Typography** | Bold Gujarati Unicode headlines; high-contrast dark text on white | Custom **BBC Reith** (humanist sans/serif) built for screen legibility | **Roboto / PT Serif** pairing for analytical authority | Use `Noto Sans Gujarati` + `Inter` + `Noto Sans Devanagari` with clear scale |
| **News Cards** | Compact cards with thumbnail, category tag, and bold headline | Clean cards with 16:9 image, concise headline, timestamp, and topic tag | Structured cards with clear borders, bylines, and summary excerpts | Clean 16:9 editorial cards with district/category badge and timestamp |
| **Article Readability** | Good contrast, though often interrupted by heavy ad slots | Frictionless reading, generous line-height, zero clutter | Long-form friendly, clear subheadings, bookmark/save features | Prioritize distraction-free reading column (`65–75ch` max-width) |
| **Mobile Experience** | Single-column feed with collapsible drawer and sticky bottom/top bars | Highly responsive, fast-loading, accessible tap targets | Fluid responsive grid with *Shorts* and mobile-friendly menus | Mobile-first `390px` layout with sticky header and thumb-friendly nav |

---

## 6. WEBSITE SITEMAP

```text
Urban Gujarat (/)
├── Global Header
│   ├── Brand Logo + Tagline ("હિમ્મત અમારી • ધબકાર તમારો")
│   ├── Primary Nav: Home | Top News | Gujarat | Districts | India | World | Spirituality
│   ├── District Selector (Anand, Kheda, Ahmedabad, Vadodara, Surat, Rajkot + Talukas)
│   ├── Language Switcher (ગુજરાતી | English | हिन्दी)
│   ├── Search Bar / Modal
│   └── E-Paper CTA Button
├── 1. Homepage (/)
│   ├── Breaking News Ticker
│   ├── Hero Lead Story + Top Stories Grid
│   ├── Anand & Kheda Spotlight
│   ├── Maru Gujarat (Statewide)
│   ├── Trending News Sidebar/Strip
│   ├── Latest News Feed
│   └── E-Paper Promo Banner
├── 2. District News (/district/:slug)
│   ├── District Header & Taluka Filter Pills (e.g., Anand -> V.V. Nagar, Karamsad, Borsad, Petlad)
│   └── District Article Grid + Pagination
├── 3. Category News (/category/:slug)
├── 4. Article Details (/article/:slug)
│   ├── Breadcrumb (Home > District/Category > Article)
│   ├── Headline, Subtitle, Author, Date/Time, Reading Time
│   ├── Featured Editorial Image + Caption
│   ├── Article Body + Social Share Bar (WhatsApp, X, Facebook, Copy Link)
│   └── Related Articles
├── 5. Search Results (/search?q=...)
├── 6. E-Paper (/epaper)
│   ├── Date & Edition Selector
│   └── Interactive Page Viewer + Download/Zoom
├── 7. About Us (/about)
├── 8. Contact Us (/contact)
└── Global Footer (Brand Bio, Quick Links, Top Districts, Categories, Social Links, Copyright)
```

---

## 7. USER FLOWS

### FLOW A: Reading Local News
```mermaid
flowchart LR
    A[User lands on Homepage] --> B[Sees Breaking Ticker & Hero Lead]
    B --> C[Scrolls to Anand & Kheda Spotlight]
    C --> D[Clicks Local Story Card]
    D --> E[Reads Article Details]
    E --> F[Clicks Related Local Story]
```

### FLOW B: Finding News by District
```mermaid
flowchart LR
    A[User clicks District Selector in Header] --> B[Selects District e.g. Anand or Kheda]
    B --> C[Lands on District News Page]
    C --> D{Filter by Taluka?}
    D -- Yes --> E[Clicks Taluka Pill e.g. V.V. Nagar]
    D -- No --> F[Browses All District Stories]
    E --> G[Opens Article Details]
    F --> G
```

### FLOW C: Searching for a Specific News Article
```mermaid
flowchart LR
    A[User clicks Search Icon] --> B[Types Keyword e.g. Anand Express]
    B --> C[Submits Query]
    C --> D[Views Search Results Page]
    D --> E{Results Found?}
    E -- Yes --> F[Clicks Matching Article]
    E -- No --> G[Sees Empty State + Trending Suggestions]
```

### FLOW D: Switching Between Gujarati, English, and Hindi
```mermaid
flowchart LR
    A[User clicks Language Switcher] --> B[Selects ગુજરાતી / English / हिन्दी]
    B --> C[UI Labels & Content Update]
    C --> D[Active Language Persisted in URL/State]
```

### FLOW E: Reading E-Paper
```mermaid
flowchart LR
    A[User clicks E-Paper CTA in Header] --> B[Lands on E-Paper Page]
    B --> C[Selects Date & Edition]
    C --> D[Views Newspaper Page]
    D --> E[Zooms / Navigates Pages / Downloads PDF]
```

### FLOW F: Sharing an Article
```mermaid
flowchart LR
    A[User is on Article Details Page] --> B[Clicks Share Bar]
    B --> C{Platform?}
    C -- WhatsApp --> D[Opens WhatsApp Share Intent]
    C -- Copy Link --> E[Copies URL + Shows Toast]
    C -- X / Facebook --> F[Opens Social Share Dialog]
```

---

## 8. DESIGN DIRECTION & PRELIMINARY DESIGN SYSTEM

### Brand & Editorial Direction
- **Aesthetic:** Modern Indian digital newspaper — clean, authoritative, distraction-free, and mobile-first.
- **Preserved Identity:** Keep the `Urban Gujarat` name, tagline *"હિમ્મત અમારી • ધબકાર તમારો"*, and signature red `#E53935`.

### Color System
- **Primary Brand Accent:** `#E53935` (Editorial Red — used for Breaking News badges, primary CTAs, active nav indicators)
- **Primary Hover:** `#C62828`
- **Background Canvas:** `#FFFFFF` (Primary), `#F8F9FA` (Secondary/Card subtle surface)
- **Text Ink:** `#111827` (Primary Headlines/Body), `#4B5563` (Secondary/Excerpts), `#6B7280` (Metadata/Timestamps)
- **Borders & Dividers:** `#E5E7EB`

### Typography System
- **Gujarati:** `Noto Sans Gujarati`, sans-serif
- **English:** `Inter`, sans-serif
- **Hindi:** `Noto Sans Devanagari`, sans-serif
- **Scale (Desktop / Mobile):**
  - Hero Headline (`H1`): `36px / 26px` (Bold `700`, line-height `1.3`)
  - Section Title (`H2`): `24px / 20px` (Bold `700`, line-height `1.35`)
  - Card Title (`H3`): `18px / 16px` (SemiBold `600`, line-height `1.45`)
  - Article Body: `18px / 16px` (Regular `400`, line-height `1.7` for Gujarati/Devanagari legibility)
  - Metadata / Tags: `12px–13px` (Medium `500`)

### Spacing, Grid & Components
- **Spacing Scale:** `4px` base unit (`4, 8, 12, 16, 24, 32, 48, 64px`).
- **Border Radius:** `8px` for cards/images, `6px` for buttons/inputs, `9999px` for category/taluka pills.
- **News Cards:** Clean `16:9` thumbnail, category/district pill, concise 2–3 line headline, and timestamp.
- **Buttons:** Solid `#E53935` primary CTA, outlined `#E5E7EB` secondary buttons, ghost icon buttons for share/search.

---

## 9. FIGMA DESIGN PREPARATION (PHASE 2 CHECKLIST)

### Target Viewport Frames & Grids
| Viewport | Frame Size | Layout Grid |
| :--- | :--- | :--- |
| **Desktop** | `1440 × 1024 px` | 12-column grid, `1280px` max-width container, `24px` gutter, `80px` margin |
| **Laptop** | `1366 × 768 px` | 12-column grid, `1200px` max-width container, `24px` gutter, `83px` margin |
| **Tablet** | `768 × 1024 px` | 8-column grid, `20px` gutter, `32px` margin |
| **Mobile** | `390 × 844 px` | 4-column grid, `16px` gutter, `16px` margin |

### Pages to Design (Desktop + Mobile + Reusable Components)
1. **Homepage** (Breaking ticker, Hero, Anand/Kheda spotlight, Maru Gujarat, Trending, Latest, E-Paper promo)
2. **District News** (District header, Taluka filter pills, story grid)
3. **Category News** (Category header, featured story, list/grid)
4. **Article Details** (Breadcrumb, headline, metadata, body, share bar, related stories)
5. **Search Results** (Search input, filter/sort, results list, empty state)
6. **E-Paper** (Date/edition selector, interactive page viewer, download)
7. **About Us** (Editorial mission, Anand/Kheda roots, team/standards)
8. **Contact Us** (Contact form, newsroom address, tip-line/social links)

---

## 10. FINAL RECOMMENDATIONS

1. **Prioritize Hyper-Local UX:** Make Anand & Kheda (and their talukas) effortless to reach via a dedicated District Selector rather than burying 25+ cities in a flat menu.
2. **Upgrade Gujarati Readability:** Adopt `Noto Sans Gujarati` with generous line-height (`1.6–1.7`) and a clean white editorial canvas.
3. **Establish Visual Restraint:** Use `#E53935` purposefully for breaking news and primary actions, letting editorial photography and typography lead.
4. **Proceed to Phase 2 (Figma):** Start by building the Design System (colors, type styles, 4-viewport grids, and reusable News Card/Header/Footer components) before assembling the 8 core pages.

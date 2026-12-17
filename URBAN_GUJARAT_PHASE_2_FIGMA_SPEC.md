# URBAN GUJARAT — PHASE 2
# COMPLETE FIGMA UI/UX DESIGN SYSTEM & WEBSITE SCREENS SPECIFICATION

**Project:** Urban Gujarat — Modern Digital News Platform  
**Original Website:** [https://urbangujarat.com/public/](https://urbangujarat.com/public/)  
**Phase 1 Reference:** [URBAN_GUJARAT_PHASE_1_RESEARCH.md](file:///c:/Users/Vivek/OneDrive/Desktop/urban-gujrat/URBAN_GUJARAT_PHASE_1_RESEARCH.md)  
**Authentic Logo Asset:** [urban-gujarat-logo.PNG](file:///c:/Users/Vivek/OneDrive/Desktop/urban-gujrat/assets/urban-gujarat-logo.PNG) (extracted directly from `https://urbangujarat.com/public/assets/images/logo.PNG`, `179,174` bytes)  

> [!NOTE]
> **Figma Integration Status:** Direct Figma API/MCP creation is not connected in this environment. No Figma file has been fabricated. Instead, this document provides a complete, implementation-ready Figma specification—including exact color tokens, typography scales, Auto Layout component specs, 4-viewport grids, all 8 screens (Desktop + Mobile), multilingual copy, and interactive prototype wiring—ready for immediate assembly in Figma.

---

## 1. CRITICAL BRAND IDENTITY & LOGO RULES

1. **Authentic Logo:** Import `assets/urban-gujarat-logo.PNG` directly into Figma (`PAGE 01 — Brand Identity & Design System`) as a master component `Brand/Logo`.
   - **Strict Rules:** Do not recreate, recolor, distort, or replace with text. Lock aspect ratio (`Constrain proportions`).
   - **Placement:** Desktop Header (`height: 44px`), Mobile Header (`height: 32px`), Footer (`height: 40px`).
   - **Tagline:** `"હિમ્મત અમારી • ધબકાર તમારો"` paired in `Noto Sans Gujarati` (`11px`, Medium, `#687586`).
2. **Red + Blue Editorial Color System:**
   - **Primary Red (`#C62828` / `#E53935`):** Breaking news badges, live indicators, active navigation underline, primary CTAs.
   - **Primary Blue (`#173B67`):** Top utility bar, secondary buttons, category links, District Selector active states.
   - **Dark Navy (`#10243A`):** Display headlines, `H1`–`H3` headings, footer background.
   - **Neutrals:** White (`#FFFFFF` main canvas), Light Background (`#F5F7FA`), Light Gray (`#E8EDF3` borders/dividers), Body Text (`#273444`), Secondary Text (`#687586`).

---

## 2. FIGMA FILE STRUCTURE (8 PAGES)

Organize the Figma file into these exact 8 pages:
1. `PAGE 01 — Brand Identity & Design System`
2. `PAGE 02 — Components Library`
3. `PAGE 03 — Desktop Wireframes`
4. `PAGE 04 — Mobile Wireframes`
5. `PAGE 05 — Desktop High-Fidelity UI`
6. `PAGE 06 — Mobile High-Fidelity UI`
7. `PAGE 07 — Interactive Prototype`
8. `PAGE 08 — Final Presentation`

---

## 3. DESIGN SYSTEM (`PAGE 01`)

### 3.1 Color Styles
| Token Name | Hex | Usage |
| :--- | :--- | :--- |
| `Brand/Red-Primary` | `#C62828` | Primary CTA, Breaking badge, active tab indicator |
| `Brand/Red-Bright` | `#E53935` | Live dot, hover state |
| `Brand/Blue-Primary` | `#173B67` | Utility bar, links, secondary buttons, district pill active |
| `Brand/Navy-Dark` | `#10243A` | Headings (`H1`–`H4`), Footer background |
| `Neutral/White` | `#FFFFFF` | Main page background, card surface |
| `Neutral/Bg-Light` | `#F5F7FA` | Section alternating background, input fill |
| `Neutral/Border-Light` | `#E8EDF3` | Card borders (`1px`), dividers |
| `Text/Body` | `#273444` | Article body, card excerpts |
| `Text/Secondary` | `#687586` | Timestamps, author meta, captions |
| `Status/Success` | `#15803D` | Form submission success |
| `Status/Warning` | `#B45309` | Editorial notice |

### 3.2 Typography Styles (8px-aligned)
- **Gujarati:** `Noto Sans Gujarati` | **English:** `Inter` | **Hindi:** `Noto Sans Devanagari`
- **Desktop / Mobile Scale:**
  - `Display / Hero`: `36px / 26px`, Bold `700`, Line-height `1.3`
  - `H1`: `32px / 24px`, Bold `700`, Line-height `1.3`
  - `H2`: `24px / 20px`, Bold `700`, Line-height `1.35`
  - `H3`: `18px / 16px`, SemiBold `600`, Line-height `1.45`
  - `H4`: `16px / 15px`, SemiBold `600`, Line-height `1.45`
  - `Body Large`: `18px / 16px`, Regular `400`, Line-height `1.7` *(Article body)*
  - `Body Medium`: `15px / 14px`, Regular `400`, Line-height `1.6`
  - `Body Small / Caption`: `13px / 12px`, Medium `500`, Line-height `1.4`

### 3.3 Spacing & Layout Grids
- **Spacing System:** `8px` base (`4, 8, 12, 16, 24, 32, 48, 64px`).
- **Responsive Frames & Grids:**
  - **Desktop (`1440 × 1024`):** 12 cols, `1280px` container, `24px` gutter, `80px` margin.
  - **Laptop (`1366 × 768`):** 12 cols, `1200px` container, `24px` gutter, `83px` margin.
  - **Tablet (`768 × 1024`):** 8 cols, `20px` gutter, `32px` margin.
  - **Mobile (`390 × 844`):** 4 cols, `16px` gutter, `16px` margin.

---

## 4. COMPONENTS LIBRARY (`PAGE 02`)

Build all components with **Auto Layout** and **Variants**:
1. `Header/Desktop` & `Header/Mobile` (Logo + Utility bar + Main Nav + Search + Language Switcher + E-Paper CTA)
2. `Nav/District-Selector` (Variants: `Closed`, `Open Dropdown` with Anand, Kheda, Ahmedabad, Vadodara, Surat, Rajkot + Talukas)
3. `Nav/Language-Switcher` (Variants: `GU Active`, `EN Active`, `HI Active`)
4. `Ticker/Breaking-News` (Red `#C62828` badge + scrolling/fading headline)
5. `Card/News-Hero` (`16:9` image, category pill, `H1` headline, excerpt, timestamp)
6. `Card/News-Standard` (`16:9` image, district/category pill, `H3` headline, timestamp)
7. `Card/News-Compact` (Horizontal thumbnail `96×72px` + `H4` headline + timestamp, for Trending/Latest)
8. `Badge/Category` & `Badge/District` (Variants: `Red`, `Blue`, `Neutral`)
9. `Button/Primary` (`#C62828`), `Button/Secondary` (`#173B67`), `Button/Outline` (`#E8EDF3`)
10. `Article/Meta-Bar` (Author avatar, name, date, reading time, share icons)
11. `Nav/Pagination` & `Nav/Mobile-Bottom-Bar` (Home, Districts, E-Paper, Search)
12. `Footer/Desktop` & `Footer/Mobile` (`#10243A` Dark Navy, Logo, Quick Links, Districts, Socials)

---

## 5. MULTILINGUAL SAMPLE HEADLINES (REALISTIC COPY)

Use these realistic headlines in `PAGE 05` & `PAGE 06` to test text wrapping and line-height:
- **Gujarati (`Noto Sans Gujarati`):**
  - *Hero:* `"આણંદ-ખેડામાં વિકાસના નવા પ્રોજેક્ટ્સને મંજૂરી: રોડ અને શિક્ષણ સુવિધાઓમાં થશે મોટો વધારો"`
  - *Breaking:* `"વલ્લભ વિદ્યાનગરમાં યુનિવર્સિટી પરીક્ષાનું નવું ટાઈમટેબલ જાહેર"`
- **English (`Inter`):**
  - *Hero:* `"New Infrastructure Projects Approved for Anand and Kheda: Major Boost to Roads and Education"`
  - *Breaking:* `"University Exam Timetable Announced in Vallabh Vidyanagar"`
- **Hindi (`Noto Sans Devanagari`):**
  - *Hero:* `"आनंद-खेड़ा में नई विकास परियोजनाओं को मंजूरी: सड़क और शिक्षा सुविधाओं में होगा बड़ा सुधार"`
  - *Breaking:* `"वल्लभ विद्यानगर में विश्वविद्यालय परीक्षा का नया टाइमटेबल जारी"`

---

## 6. ALL 8 WEBSITE SCREENS (`PAGE 03`–`PAGE 06`)

Design **Desktop (`1440×1024`)** and **Mobile (`390×844`)** for every screen:
1. **SCREEN 01 — HOMEPAGE:** Top utility bar (`#173B67`), Logo + Main Nav, Breaking News Ticker (`#C62828`), Hero Lead + Trending Sidebar, Anand & Kheda Spotlight, Maru Gujarat, Latest News, National & International, E-Paper Promo Banner, Social Media strip, Footer (`#10243A`).
2. **SCREEN 02 — DISTRICT NEWS:** District Selector header, District title (`આણંદ` / `Anand`), Taluka filter pills (`Vallabh Vidyanagar`, `Karamsad`, `Borsad`, `Petlad`, `Khambhat`, `Anklav`, `Umreth`, `Sojitra`), 3-col Desktop / 1-col Mobile news grid, Pagination, Related Districts.
3. **SCREEN 03 — CATEGORY NEWS:** Category tabs (`Politics`, `Business`, `Sports`, `Education`, `Technology`, `Entertainment`, `Local`), Featured category story, organized 3-col card grid.
4. **SCREEN 04 — ARTICLE DETAILS:** Breadcrumb, `H1` headline, `Article/Meta-Bar` (Author, Date, Category/District, Reading Time), `16:9` Featured Image + Caption, `720px` max-width reading column (`18px` body, `1.7` line-height), Social Share bar (WhatsApp, X, Facebook, Copy Link), Related News + Trending sidebar.
5. **SCREEN 05 — SEARCH RESULTS:** Search input bar, Recent/Trending suggestions, Category & Date filters, Results list, Empty/No-results state.
6. **SCREEN 06 — E-PAPER:** E-Paper heading, Date & Edition selector, Newspaper cover preview, "Read Newspaper" primary CTA (`#C62828`) & Download button.
7. **SCREEN 07 — ABOUT US:** Organization introduction, Mission & Vision, Editorial identity (`Urban Gujarat — Anand, Gujarat`), Contact/Social links. *(No invented company facts.)*
8. **SCREEN 08 — CONTACT US:** Contact form (Name, Email, Subject, Message, Submit CTA), verified newsroom location (Anand, Gujarat), Social media links.

---

## 7. INTERACTIVE PROTOTYPE (`PAGE 07`) & QUALITY AUDIT (`PAGE 08`)

### Prototype Connections
- `Homepage` → `District News` (via District Selector or Anand/Kheda section)
- `Homepage` → `Category News` (via Main Nav)
- `Any News Card` → `Article Details`
- `Header Search Icon` → `Search Results`
- `Language Switcher` → Swaps between `GU` / `EN` / `HI` frame variants
- `Header E-Paper CTA` → `E-Paper`
- `Mobile Hamburger` → Opens `Mobile Nav Drawer` overlay; `Back` returns to previous frame.

### Design Consistency Audit Checklist
- [x] Original `urban-gujarat-logo.PNG` preserved without distortion or recoloring
- [x] Red (`#C62828`) + Blue (`#173B67`) + Navy (`#10243A`) theme balanced on `#FFFFFF` canvas
- [x] `Noto Sans Gujarati`, `Inter`, and `Noto Sans Devanagari` applied per language
- [x] Desktop (`1440×1024`), Laptop (`1366×768`), Tablet (`768×1024`), Mobile (`390×844`) grids defined
- [x] All 8 screens + mobile counterparts + interactive prototype flows specified

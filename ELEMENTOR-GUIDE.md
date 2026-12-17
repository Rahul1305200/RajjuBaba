# Rajjubaba.com homepage – Elementor build guide

Approved design: https://rahul1305200.github.io/RajjuBaba/
Build it as a **new draft page**. Take a full backup first. Set it as the homepage only after Rahul approves it.

All text on the page is copied word for word from the live site. Copy it from the design, and don't rewrite anything.

---

## 0. Before you start

**Page settings:** Page Layout = **Elementor Full Width**. This keeps the theme's sidebar header and footer.

**Site Settings → Global Colors**

| Name | Hex |
|---|---|
| Background | `#000000` |
| Surface (cards, fields) | `#2D2D2D` |
| Footer | `#1D1D1D` |
| Heading | `#FFFFFF` |
| Text | `#999999` |
| Accent (amber) | `#F2B104` |
| Button hover | `#6A6A6A` |
| Price | `#958E09` |

**Site Settings → Global Fonts** (same as the theme, don't change them)

| Use | Font | Size (desktop / mobile) | Weight |
|---|---|---|---|
| Section title (H2) | Roboto Condensed | 39 / 32px, line-height 1.3 | 700 |
| Post title (H3) | Roboto Condensed | 32 / 30px, line-height 1.4 | 700 |
| Body | Open Sans | 18px, line-height 1.75 | 400 |
| Meta (author, date) | Open Sans | 14px | 400 |
| Buttons | Roboto Condensed | 18px, uppercase, letter-spacing 1px | 700 |

**Spacing scale.** Use only these values: **8 · 16 · 24 · 32 · 48 · 64 · 96px**.

- Every section: padding **96px top and bottom** on desktop, **64px** on tablet and mobile.
- Section title to content: **48px** desktop, **32px** mobile.
- Content width: **940px**. Paragraphs max **680px**.

**Section order and CSS IDs** (Advanced → CSS ID)

`home` · `about` · `music` · `shop` · `tour` · `contact`

(Client, 17 Dec: the Buy me a coffee section is removed. Its menu item opens the existing page.)

---

## 1. Hero – `#home`

- **Container:** min-height 100vh (mobile: 100vh minus the header). Background image `cropped-Rajju-Baba-portrait-1.png`. Position: desktop center right, mobile top center.
- **Background overlay:**
  - Desktop: gradient left → right, `rgba(0,0,0,.55)` → transparent at 45%, plus bottom → `rgba(0,0,0,.8)`.
  - Mobile: gradient top → bottom, transparent → `rgba(0,0,0,.85)`.
- **Motion Effects:** Background → Ken Burns ON, zoom in, 24s.
- **Client, 17 Dec:** no visible name, tagline, genre line or latest-track card. The photo carries the hero.
- **H1 "Rajju Baba"** stays in the page but hidden (Elementor: Heading widget + custom CSS class `elementor-screen-only`), for Google and screen readers.
- **Desktop only, bottom left (padding-left 7%, 130px from the bottom):** 2 buttons, gap 12px: **Buy my Music** → `#shop` (filled) · **Videos** → `#music` (outline). Hidden on mobile.
- **Entrance animation:** Fade In Up, 0.9s.
- **Scroll cue:** the animated mouse icon + "SCROLL" (Open Sans 12px, letter-spacing 2px) → `#about`. Use a Lottie or Icon widget, or the custom HTML from the design.

## 2. About – `#about`

- Heading H2: **About**, centred.
- 2 columns on desktop (380px image | text, gap 64px). Stacked on mobile.
- **Image:** `Rajju-Baba-Avalogo-dark` (765×1024).
- **Text Editor:** the full /about/ paragraph, exactly as on the site.
- **Link:** **Read more** → /about/ (amber ring arrow).

## 3. Videos – `#music` (menu label "Videos", client 17 Dec)

- Section background: the video thumbnail, blurred 70px, opacity .42, under a black gradient.
- Heading H2: **Live in Psylan Festival, Netherlands**
- No text paragraph.
- **Video widget:** YouTube https://www.youtube.com/watch?v=2Y6NepqbZ-Q, Image Overlay ON, Lazy Load ON. Margin 0 top, 32px bottom. Box-shadow `0 30px 80px rgba(0,0,0,.6)`, radius 14px.
- **3 Buttons in one row, centred, gap 16px:** Soundcloud · Spotify · Apple Music. Keep the current links (client: "let the button links for my music remain"). Outline style (see 8).

## 4. Buy my Music – `#shop`

- Heading H2: **Buy my Music**
- **Products widget (WooCommerce):**
  - Query: Latest. Exclude category "Payments and Donations".
  - 4 products. Columns 4 on desktop (≥1200px), 2 below.
  - Gap 48px × 24px on desktop, 32px × 16px on mobile.
  - Card background `#2D2D2D`, image 1:1, title and price centred and underlined.
- **Button:** **Visit Shop** → /shop/, centred, 48px above.

## 5. Tour dates & Blog – `#tour`

- Section background: gradient `#0B0B0B` → `#111111`.
- Heading H2: **Tour dates & Blog**
- **Posts widget:** Skin Classic, 3 posts, 1 column, no image.
  - Show title, author, date, excerpt and **Continue reading**.
  - Card: background `rgba(255,255,255,.025)`, border 1px `rgba(255,255,255,.1)`, radius 6px, padding 48px (mobile 32px), gap 32px.
  - Sticky posts show the **FEATURED** label: amber, Roboto Condensed 14px 600 uppercase.
- **Button:** **View All** → /blog/

## 6. Contact – `#contact`

- Section background: gradient `#0B0B0B` → `#111111`.
- Heading H2: **Send me a message**
- **Text:** both paragraphs from /contact/, exactly as written.
- **5 Outline buttons, gap 16px:** Soundcloud · Youtube · Spotify · Instagram · facebook.
- **Form:** the existing **WPForms form ID 157** (shortcode `[wpforms id="157"]`), so messages still reach the inbox.

## 7. Header and menu

- **Logo (client, 17 Dec):** the grey logo (`logo-grey.webp`, fallback `logo-grey.png`, 400×224) replaces the site title and tagline, top left. Customizer → Site Identity → Logo; hide the title and tagline. Size: 180px wide in the desktop sidebar, 56px tall in the mobile bar.
- **No search and no header icons** (client: the cart "doesn't look good on the header").
- **Desktop:** keep the theme's sidebar. Menu (Appearance → Menus), using Custom Links so they work from every page:
  - Home `/#home`
  - About `/#about`
  - Videos `/#music`
  - Buy my Music `/#shop`
  - Tour dates & Blog `/#tour`
  - Buy me a coffee `/product/buy-me-a-coffee/`
  - Contact `/#contact`
  - Cart `/cart/`: cart **icon** with the item count, last item (a menu-cart plugin or the custom HTML from the design)
- **Mobile (brief: "Sticky header/menu on mobile that stays visible while scrolling"):**
  - Sticky top bar, 80px: the logo only.
  - Under it, a sticky strip with the same menu (46px tall, swipe sideways, Titillium Web 15px 600). The current section is amber. The cart icon stays pinned at the right end of the strip.
  - Elementor Pro: build the header in Theme Builder with Sticky = Top. Without Pro: add the strip with the custom HTML/CSS from the design.

## 8. Hover effects (apply everywhere)

| Element | Normal | Hover |
|---|---|---|
| Button (solid) | Amber bg, `#020202` text, radius 32px, padding 14px 41px | Fills `#6A6A6A` from the left over 0.35s, white text. Press: scale 0.97 |
| Button (outline) | Transparent bg, 2px amber border, amber text | Fills `#222` from the left, border removed |
| Shop card | Image scale 1 | Card lifts 6px with shadow `0 18px 40px rgba(0,0,0,.55)`. Image zooms to 1.05 (0.5s). On desktop, Add to cart slides up 12px and fades in |
| Blog card | Border `rgba(255,255,255,.1)` | Border `rgba(242,177,4,.6)`, background `rgba(255,255,255,.04)` |
| "Continue reading" / "Read more" | White text, 40px amber ring, › | Text turns amber; › moves 3px right |
| Menu link | White | Amber, with a 2px amber underline sliding in from the left (0.3s) |
| Video | Thumbnail brightness 0.82 | Brightness 1, scale 1.02. Play button scale 1.12, red |

Scroll reveal: each block fades up 24px over 0.8s as it enters the screen (Motion Effects → Entrance: Fade In Up).
Turn all motion off for "reduce motion" users. Elementor does this when "Reduce Motion" is respected in Site Settings.

## 9. Check before handing over

- Test at 360, 414, 768, 1024 and 1440px: no sideways scroll, and every button stays on one line.
- On mobile, the header and section strip stay visible while scrolling.
- Menu links work from the Shop and Blog pages (`/#section`).
- A new product or post appears automatically.
- Images are served as WebP (Converter for Media plugin).

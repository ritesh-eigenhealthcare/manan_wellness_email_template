# Manan Wellness — Email Design System

Design rules for every Manan Wellness email template. It is built from the Figma foundation kit in `design-ref/` and the doctor invitation reference in `reference/doctor_invitation_mail_ref.png`.

**Read this before writing or changing any template.** Use only the tokens below. Do not invent colours, sizes or illustration styles.

## Source files

| File | What it defines |
|---|---|
| `design-ref/colors.png` | The full colour palette: 7 ramps with hover and active states and contrast ratios |
| `design-ref/manan-illustration.png` | Illustration palette and rules (spec v1.1.0) |
| `design-ref/design-principle.png` | Design principles (Material 3: Personal, Spirited, Unexpected) |
| `design-ref/design-guidance.png` | Material 3 Design Kit guidance (Material Symbols, Google Fonts, theme builder) |
| `reference/doctor_invitation_mail_ref.png` | Approved layout reference for a full email |
| `assets/manan-logo.png` | Wordmark logo (the "MW" scribble) |
| `assets/illustration-manan.png` | Original hero illustration (two speech bubbles) |
| `assets/illustrations/*.svg` | Doctor invitation art: onboarding hero and four feature pictures. `npm run icons` exports them to PNG |

The foundation is **Material 3**, using Google's colour family (Green, Blue, Purple, Yellow, Red) with Material Symbols for icons.

---

## 1. Principles

Adapted from the Material 3 principles for a healthcare email.

1. **Personal.** Greet the recipient directly (`Dear Doctor,`; use `Dear Dr. <last name>,` only when your platform can fill the name in) and sign off with a real contact. Write like a person, not a broadcast.
2. **Spirited.** Keep the hand-made illustration and the green primary action. The warmth comes from these two things, so don't add more decoration.
3. **Unexpected, but calm.** The illustration style is playful (marker and cut paper). The layout around it stays plain, with lots of whitespace and one action per section.
4. **Trustworthy.** This is a medical and mental-health product. Use clear hierarchy, readable contrast, honest copy and no pressure. Always include the confidentiality line. Add an unsubscribe link before a bulk send (the email platform normally inserts it).

---

## 2. Colour

### 2.1 Ramps

Each ramp has the same 10 steps: **Light, Light:hover, Light:active, Normal, Normal:hover, Normal:active, Dark, Dark:hover, Dark:active, Darker**. In email there is no hover state, so use the Normal, Light and Dark steps and leave out the hover and active ones. The hover and active values are kept here for web or app parity.

#### Green (primary, brand)

| Step | Hex |
|---|---|
| Light | `#EBF6EE` |
| Light:hover | `#E1F2E5` |
| Light:active | `#C0E4CA` |
| **Normal** | `#34A853` |
| Normal:hover | `#2F974B` |
| Normal:active | `#2A8642` |
| Dark | `#277E3E` |
| Dark:hover | `#1F6532` |
| Dark:active | `#174C25` |
| Darker | `#123B1D` |

#### Blue

| Step | Hex |
|---|---|
| Light | `#ECF3FE` |
| Light:hover | `#E3EDFD` |
| Light:active | `#C4D9FC` |
| **Normal** | `#4285F4` |
| Normal:hover | `#3B78DC` |
| Normal:active | `#356AC3` |
| Dark | `#3264B7` |
| Dark:hover | `#285092` |
| Dark:active | `#1E3C6E` |
| Darker | `#172F55` |

#### Purple

| Step | Hex |
|---|---|
| Light | `#F5F1FD` |
| Light:hover | `#F0EBFC` |
| Light:active | `#E1D5F9` |
| **Normal** | `#9E77ED` |
| Normal:hover | `#8E6BD5` |
| Normal:active | `#7E5FBE` |
| Dark | `#7759B2` |
| Dark:hover | `#5F478E` |
| Dark:active | `#47366B` |
| Darker | `#372A53` |

#### Yellow

| Step | Hex |
|---|---|
| Light | `#FFF8E6` |
| Light:hover | `#FEF5D9` |
| Light:active | `#FEEAB1` |
| **Normal** | `#FBBC04` |
| Normal:hover | `#E2A904` |
| Normal:active | `#C99603` |
| Dark | `#BC8D03` |
| Dark:hover | `#977102` |
| Dark:active | `#715502` |
| Darker | `#584201` |

#### Red

| Step | Hex |
|---|---|
| Light | `#FDECEB` |
| Light:hover | `#FCE3E1` |
| Light:active | `#F8C5C0` |
| **Normal** | `#EA4335` |
| Normal:hover | `#D33C30` |
| Normal:active | `#BB362A` |
| Dark | `#B03228` |
| Dark:hover | `#8C2820` |
| Dark:active | `#691E18` |
| Darker | `#521713` |

#### Surface (backgrounds)

| Step | Hex |
|---|---|
| White | `#FFFFFF` |
| White:hover | `#FCFDFD` |
| White:active | `#F5F7F9` |
| Light | `#FCFDFD` |
| Light:hover | `#F5F7F9` |
| Light:active | `#F0F3F6` |
| **Normal** | `#F9FAFB` |
| Normal:hover | `#F2F4F7` |
| Normal:active | `#EBEEF2` |
| Dark | `#F6F8F9` |

#### Grey (text and neutrals)

The Figma ramp runs from Lighter to Dark:active. Read the Normal step as the **ink** colour.

| Step | Hex |
|---|---|
| Lighter | `#929394` |
| Light:hover | `#7C7D7F` |
| Light:active | `#616265` |
| **Normal (ink)** | `#0C0E12` |
| Normal:hover | `#0A0C0F` |
| Normal:active | `#090A0D` |
| Dark | `#040506` |
| Dark:hover | `#030405` |
| Dark:active | `#010202` |

> Hex values were read from the exported PNG of the Figma kit. Check them against Figma before final sign-off. This applies to any value that looks off.

### 2.2 Semantic roles in email

| Role | Token | Hex |
|---|---|---|
| Page background (outside the card) | Surface Normal | `#F9FAFB` |
| Email card / content background | White | `#FFFFFF` |
| Soft section band ("How it works") | Surface Normal:hover | `#F2F4F7` |
| Footer band | Surface Normal:hover | `#F2F4F7` |
| Illustration frame | Surface White:active | `#F5F7F9` |
| Icon circle | Surface Light:active | `#F0F3F6` |
| Headings | Grey Normal (ink) | `#0C0E12` |
| Heading on a green band | Green Darker | `#123B1D` |
| Body text | Grey Light:active | `#616265` |
| Secondary / meta text (preheader, footer) | Grey Light:hover | `#7C7D7F` |
| Primary button background | Green Dark by default; the doctor invitation uses Green Normal `#34A853` to match the reference (see 2.3) |
| Primary button text | White | `#FFFFFF` |
| Secondary button border and text | Green Dark | `#277E3E` |
| Links | Green Dark | `#277E3E`, underlined |
| Feature icons | Green Normal | `#34A853` |
| Step number circle | Green Dark by default, Green Normal in the doctor invitation; white numeral | `#277E3E` / `#34A853` |
| Divider / hairline | Surface Normal:active | `#EBEEF2` |
| Error / warning (system emails only) | Red Normal / Light | `#EA4335` / `#FDECEB` |

Blue, Purple and Yellow are accents and are **not** used for UI chrome in email. They appear mainly in illustrations. A Yellow or Red callout is allowed only for a real warning or error in a transactional email.

### 2.3 Contrast rules

Contrast ratios are printed on every swatch in the Figma kit.

- **White text on Green Normal `#34A853` is only 3.06:1 and fails AA for normal text.** Use **Green Dark `#277E3E`** (about 5:1 or better) for any button or badge that carries white text. The doctor invitation uses `#34A853` on its buttons and number circles to match the reference. The editor flags this as a contrast warning (not a blocker) in the export checks. Each button has its own colour setting, so it can be switched back to Green Dark in one click.
- Body text on white must be Grey Light:active `#616265` or darker (about 6:1).
- Do not use Grey Lighter `#929394` for text that has to be read. It is for decoration and disabled states only.
- Text on a Green Light band must be Green Darker or ink, not green Normal.
- Never use colour alone to carry meaning. Pair it with an icon or text.

---

## 3. Typography

**Typeface:** Inter, or a close geometric sans. This is inferred from the reference email, since the Figma kit only points to Google Fonts and the Material 3 kit uses Roboto for its own documentation. Confirm the brand font with design before launch.

**Email-safe stack** (many clients drop web fonts, so the fallback must look fine):

```
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
```

Load Inter with a `<link>` or `@import` in `<head>` for clients that support it (Apple Mail, iOS Mail). Don't depend on it.

### Scale

Sizes were fitted to `reference/doctor_invitation_mail_ref.png` by matching text widths in the 600px email (fitted to the earlier headline, which wrapped after "Join Manan Wellness and"). Headings of 40px or more step down to 32px on mobile, and 33–39px to 28px. Use pixel values and a unitless line-height.

| Role | Size | Weight | Line-height | Colour | Notes |
|---|---|---|---|---|---|
| Eyebrow | 12px | 600 | 1.4 | Green Dark | Sentence case, `0.08em` letter-spacing, centred, above the H1 |
| Hero heading (H1) | 34px (28px on mobile) | 600 | 1.25 | ink | Tight letter-spacing: `-0.02em`. Centred in the hero. |
| Section heading (H2) | 28px | 600 | 1.25 | ink or Green Darker | e.g. "What doctors use in the Manan app", "How it works" |
| Closing heading (H2, centred) | 32px (28px on mobile) | 600 | 1.25 | ink | e.g. "If this sounds useful" |
| Card title (H3) | 18px | 600 | 1.3 | ink | e.g. "Reach patients" |
| Lead paragraph | 16px | 400 | 1.6 | Grey Light:active | Under the hero heading, centred |
| Body | 16px | 400 | 1.55 | Grey Light:active | Greeting and intro paragraphs |
| Card body | 15px | 400 | 1.55 | Grey Light:active | Text in feature and step columns |
| Button label | 16px | 500 | 1 | White / Green Dark | |
| Meta / preheader | 12px | 400 | 1.4 | Grey Light:hover | Preheader line, centred |
| Footer | 12px | 400 | 1.5 | Grey Light:hover | Links in Green Dark |

- Sentence case everywhere. No title case in headings.
- Left-align text in the body. Centre the hero and the closing call-to-action block.
- Keep headings to two lines at the 600px width.
- Minimum body size is 14px. Footer and legal text may go to 12px.

---

## 4. Layout and spacing

### 4.1 Structure

- **Container:** 600px wide, centred. On screens under 620px it becomes fluid at 100% width.
- **Outer background:** Surface Normal `#F9FAFB`. The content sits in a **white** card on top of it.
- **Inner padding:** 40px left and right on desktop (48px in the hero), 24px on mobile.
- **Spacing unit:** 8px. Use 8, 16, 24, 32, 40, 48 and 64 only.
- **Corner radius:**
  - Buttons: full pill (`border-radius: 999px`).
  - The card has rounded ends: the illustration frame has 24px top corners and the footer has 24px bottom corners. Bands in between are square. Outlook for Windows ignores corner radius and shows square corners.
  - The illustration art itself has a 26px radius (matches the illustration spec).

### 4.2 Section order (invitation pattern)

This is the approved layout from `doctor_invitation_mail_ref.png`. Reuse the order for other emails, dropping sections that don't apply.

| # | Section | Background | Content |
|---|---|---|---|
| 1 | Preheader | Page | One line of preview text, centred, 12px, no link |
| 2 | Brand | Page | Green logo mark and "Manan Wellness", centred |
| 3 | Illustration | Surface White:active | `illustration1.svg` (hosted on mananwellness.com) at its natural 380px width, centred, 40px above and below, 24px top corners |
| 4 | Hero | White | Eyebrow "A note for doctors", centred H1, centred lead paragraph, one primary button (no arrow) |
| 5 | Greeting | White | "Dear Doctor," in 600 weight, then one short paragraph that starts "I'm writing from Manan Wellness…" (no sender name or role) |
| 6 | Features | White | H2, then four rows of picture (240px) beside title and short description, alternating sides. No subtitle. |
| 7 | Process | Surface Normal:hover | H2 and 3 numbered steps: number circle, title, description |
| 8 | Closing CTA | White | Centred H2 and one line of text. "Open the guide" (primary, arrow) and "Message on WhatsApp" (secondary, chat icon), 40px tall, side by side and centred |
| 9 | Signature | White | "Warm regards," then "The Manan Wellness team" in 600 weight and the WhatsApp number. Then the company line and the confidentiality line in 600 weight. |
| 10 | Footer | Surface Normal:hover | Grey logo mark and domain, partnerships email and postal address, reason-for-receiving line. No Privacy, Terms or Unsubscribe links in the default (they were dead `#` links). 24px bottom corners |

The onboarding guide link is `https://mananwellness.com/blog/doctor-onboarding-guide`. WhatsApp links use `https://wa.me/<country code + number>`.

### 4.3 Columns

- Multi-column blocks are equal cells on desktop. Steps use three columns with 16px gutters. Feature rows use two columns with a 32px gutter. Rows with the picture on the right still show it first on mobile.
- On mobile (under 480px) they **stack to one column**, with 24px between items.
- Each item is left-aligned. Never centre the text in a column.

### 4.4 Vertical rhythm

- Between a heading and its content: 16px.
- Between paragraphs: 16px.
- Between sections: 48px of padding (top and bottom) inside each band.
- Between a lead paragraph and a button: 32px.

---

## 5. Components

### 5.1 Logo

- Use `assets/manan-logo.png` (the "MW" scribble wordmark). Don't recreate or recolour it.
- Hero: left-aligned, about 70px wide. Footer: about 40px wide, at reduced emphasis, next to the `mananwellness.com` domain.
- Clear space: at least the height of the logo on every side.
- Always include `alt="Manan Wellness"` and set `width` and `height` attributes.

### 5.2 Buttons

All buttons are **pill shaped**, 48px tall (40px for the paired closing buttons), with 24–32px horizontal padding and a trailing arrow (`→`) when the action moves the user forward.

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | Green Dark `#277E3E` | White | none | The one main action per section |
| Secondary | Transparent / white | Green Dark | 1.5px solid Green Dark | A lower-priority or alternative action (e.g. "Message on WhatsApp") |

- One primary button per section. At most one primary and one secondary side by side.
- Build buttons as **bulletproof buttons**: a table cell with `bgcolor` and a padded `<a>`, with `mso` fallbacks. Don't use `<button>` or an image.
- Button labels are short and start with a verb: "Read the onboarding guide", "Open the guide".
- Optionally put a plain-text fallback link under a button that matters. Style it at 13px in Green Dark, underlined, centred under the button. The doctor invitation leaves these out.

### 5.3 Feature item

- A 240 x 190 illustration on its own rounded grey tile. The default template links the SVG files hosted on mananwellness.com, which Gmail and Outlook do not display; the PNG copies in `public/images/` do display.
- Beside it, vertically centred: H3 title (18px, 600), then a 15px description of one or two short sentences. No subtitle line.

### 5.4 Step item (process)

- 40px circle in Green Dark `#277E3E` with a white numeral (16px, 600), centred.
- Then an H3 title, then a 15px description.
- Numbers run 1, 2, 3 and are never skipped.

### 5.5 Illustration block

- A full-width image in a 26px-radius frame on the Surface background.
- Decorative only, so the email must make sense without it. Use short, meaningful `alt` text.

### 5.6 Links

- Colour Green Dark `#277E3E`, underlined, in both body and footer. Don't rely on colour alone.
- Footer links are separated by a mid-dot ` · `.

### 5.7 Footer

Must contain, in this order: logo and domain, a partnerships email, a postal address and a reason-for-receiving sentence. Privacy Policy, Terms of Service and **Unsubscribe** links belong here once they point to real pages. Do not ship them as `#` placeholders. For a bulk send, the email platform normally inserts the unsubscribe link, and it is required by most platforms and by anti-spam rules.

---

## 6. Icons

- **Material Symbols**, Outlined or Rounded, weight 400, optical size 24, fill on (the reference icons look filled).
- Colour Green Normal `#34A853`, displayed at 24px.
- **Export icons as PNG at 2× (48×48)** and place them inline. Email clients do not support icon fonts or inline SVG reliably.
- Always include `alt=""` when the icon sits next to a text label, and a real `alt` otherwise.

---

## 7. Illustration

Spec **v1.1.0**, "marker + cut-paper" style. All illustrations are made to this spec. Do not use stock icons, 3D art or photos in place of them.

| Property | Value |
|---|---|
| Canvas | 380 × 300 |
| Corner radius | 26 |
| Background | Surface `#F5F7F9` |
| Style | Ink marker strokes on flat, rough-edged paper shapes |

### Palette

| Name | Hex | Use |
|---|---|---|
| Paper green | `#5FBF7B` | Primary paper shape |
| Paper blue | `#5A9CF0` | Secondary paper shape |
| Paper purple | `#9B63D8` | Accent paper shape (small details) |
| Ink | `#0C0E12` | Marker strokes and details |
| Surface | `#F5F7F9` | Illustration background |

### Rules

- **No red, amber or yellow in illustrations** (Rule 10). Red `#EF7C73` in the generator is an unapproved placeholder. Use Paper purple instead.
- Use green, blue and purple shapes with ink strokes only, with one dominant shape and one small accent.
- Shapes are flat. No gradients, no shadows, and edges stay slightly rough, like hand-cut paper.
- Export for email as PNG at 2× (760 × 600 or the aspect ratio of the canvas), compressed, under 100 KB.

> These palette colours are close to the Google ramps but not identical to them. The illustration palette applies **to illustrations only**. UI colours come from section 2.

---

## 8. Voice and content

- Warm, direct and professional. Short sentences. No jargon, and no clinical language where a plain word works.
- Say what the email is, what the reader gets and what to do next, in that order.
- One idea per section. Benefit lines are one sentence of at most 12 words.
- Placeholders in templates are written `[Like this]` and are replaced before sending. Never ship a template with a `[bracket]` left in.
- Always include:
  - A personal greeting and a named human sender.
  - The line **"Patient information on Manan is kept confidential."** in 600 weight in the signature block.
  - A reason-for-receiving line in the footer, and a real Unsubscribe link before any bulk send.
- Don't make claims you can't back up (such as results or numbers). Add one fact only when you can stand behind it.

---

## 9. Email engineering rules

- **Layout:** nested `<table role="presentation">` with `cellpadding="0" cellspacing="0" border="0"`. No flexbox or grid.
- **CSS:** inline all styles. A `<style>` block is allowed for media queries and web-font loading only.
- **Colours:** hex values only, with no CSS variables and no `rgba()` on backgrounds. Set `bgcolor` attributes as well as `background-color`.
- **Width:** `max-width: 600px` with `width: 100%`, and a fixed `width="600"` for Outlook (conditional comment ghost table).
- **Images:** absolute `https` URLs, with `alt`, explicit `width`/`height`, `display:block`, `border:0`. Hero and illustration images are 2× retina. Never put essential text only in an image.
- **Dark mode:** include `<meta name="color-scheme" content="light dark">` and `<meta name="supported-color-schemes" content="light dark">`. Check that the logo and ink strokes stay visible on dark backgrounds, and provide a light backing if they don't.
- **Preheader:** hidden preview text of 40–90 characters, which becomes the left text in the top bar.
- **Accessibility:** `lang` attribute on `<html>`, a `<title>`, a logical heading order and a meaningful link text (no "click here").
- **Size:** keep the HTML under 100 KB so Gmail doesn't clip it.
- **Test in:** Gmail (web and mobile), Outlook (Windows and 365), Apple Mail, and Outlook.com in light and dark mode.

---

## 10. Do and don't

| Do | Don't |
|---|---|
| Use Green Dark for buttons with white text | Put white text on Green Normal `#34A853` at body size |
| Use one primary button per section | Stack three equal-weight buttons |
| Keep illustrations to green, blue, purple and ink | Add red, amber or yellow to an illustration |
| Keep text left-aligned | Centre body paragraphs |
| Use Material Symbols PNGs | Use emoji or icon fonts as icons |
| Use sentence case | Use ALL CAPS or Title Case headings |
| Leave whitespace between sections | Fill the 600px with decoration |
| Name a real sender and include Unsubscribe | Send from "The Team" with no unsubscribe |

---

## 11. Open items to confirm with design

1. **Brand typeface.** Inter is inferred from the reference email. Confirm it.
2. **Primary button colour.** The reference seems to use a lighter green on the hero button. This document sets Green Dark for contrast. Confirm.
3. **Hex accuracy.** Values were read from a PNG export of Figma. Verify them against the source file.
4. **Body text colour.** Grey Light:active `#616265` is chosen from the visible tone in the reference. Confirm it.

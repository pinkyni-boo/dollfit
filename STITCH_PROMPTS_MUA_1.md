# DollFit Stitch Prompt Pack - Mua 1 (V2, Builder-Safe)

This pack is optimized for UI generators like Stitch, v0, and Bolt.
It fixes common failures: context loss, inconsistent shell, token drift, and scope creep.

---

## A) How To Use This Pack

For **every page generation**, copy in this order:

1. `SUPER CONTEXT BLOCK`
2. `PAGE PROMPT` for that screen
3. Optional: `CONSISTENCY GUARD` polish pass

Do not run page prompts alone. Always attach the full Super Context.

---

## B) SUPER CONTEXT BLOCK (Paste Into Every Page Prompt)

```text
You are designing a static web app UI for "DollFit" (Mua 1 Alpha).

IMPORTANT PRODUCT SCOPE (Mua 1):
- No login UI
- No social/community
- No payment/checkout
- No affiliate links
- No admin dashboard
- No marketplace purchase flow
- Static UI only (no backend logic required in this generation)

CORE FLOWS:
- Full flow (with doll):
  Landing -> Entry -> Create Doll / Use Photo -> Base Identity -> Vibe -> Chat -> Style Direction -> Generate -> Preview -> Refine loop
- Fast flow (skip doll, photo-first):
  Landing -> Entry -> Use Photo (Skip Doll) -> Current Vibe (quick) -> AI Chat (quick brief) -> Generate -> Preview -> Refine loop

EXPERIENCE PRINCIPLE:
- Guided-first onboarding, then chat-centric styling
- Onboarding pages must stay quick, chip-based, and lightweight
- Chat is the core decision surface from Chat page onward
- Doll is optional. Never force doll creation before generating outfits.

VISUAL DIRECTION:
- Soft sakura pastel
- Feminine, modern, premium, bright
- Clean spacing and strong hierarchy
- Rounded corners, soft shadows, subtle glassmorphism
- No dark mode
- Avoid purple-dominant theme
- Avoid generic SaaS dashboard look

DESIGN TOKENS (must use consistently):
- --color-primary: #F7BFD2
- --color-secondary: #FFDDEA
- --color-surface: #FFF7FA
- --color-accent: #FFC9DE
- --color-text: #5B4B52
- --color-success: #98D8B7
- --color-warning: #F8CFA4

STATE TOKENS:
- hover glow: rgba(247, 191, 210, 0.45)
- border default: rgba(236, 192, 209, 0.75)
- focus ring: rgba(223, 127, 163, 0.45)
- card shadow: 0 20px 45px -28px rgba(108, 68, 85, 0.35)

TYPOGRAPHY:
- Modern sans for body
- Elegant serif/sans contrast allowed for headings
- Friendly and premium tone

UI SYSTEM RULES:
- Mobile-first responsive
- Keep one consistent app shell for all internal pages
- Sticky top nav on internal pages
- Rounded controls, large tap targets, visible focus states
- Keep spacing airy (never cramped)

TAILWIND MODE (when generator supports Tailwind, e.g., v0/Bolt):
- Strictly use Tailwind CSS arbitrary values for exact tokens/states
- Examples:
  - bg-[#F7BFD2]
  - text-[#5B4B52]
  - border-[rgba(236,192,209,0.75)]
  - ring-[rgba(223,127,163,0.45)]
  - hover:shadow-[0_20px_45px_-28px_rgba(108,68,85,0.35)]
- Do not replace with default Tailwind preset colors (like pink-200, rose-300)
- If tool does not output Tailwind (e.g., pure visual Stitch mode), keep exact hex/rgba values in style tokens

APP SHELL (for all internal screens except Landing):
- Sticky top nav:
  - Left: DollFit logo + badge "Mua 1 Alpha"
  - Center: current page title
  - Right: ghost pill "No login mode"
- Progress step bar below nav:
  - show current step index in 9-step journey
- Main content container:
  - max width 1200px
  - balanced side gutters
- Minimal footer:
  - links: About, Privacy, Contact
  - text: "DollFit Mua 1 Alpha"

COMPONENT STYLE GUIDELINES:
- Primary button classes should feel like:
  - rounded-full
  - soft glow on hover
  - transition-all duration-300
- Cards:
  - rounded-3xl
  - subtle border
  - soft shadow
- Inputs/chips:
  - clear selected state
  - clear focus state

ACCESSIBILITY:
- Good text contrast against pastel surfaces
- Keyboard-friendly focus styles
- Do not rely on color only for selected state

OUTPUT FORMAT:
- Return a single complete page UI design
- Include header/body/footer structure
- Keep content realistic and product-specific for DollFit
```

---

## C) PAGE PROMPTS

### 0) Landing Page

```text
Create the DollFit landing page.

Goal:
- Deliver a 5-second WOW impression
- Immediately communicate: "this app helps me style better now"

Hero:
- Title: "Your AI Stylist. Your Doll. Your Style."
- Subtitle: "From vibe to outfit in seconds."
- Micro text: "No login required. Try instantly."
- Extra micro text: "Skip doll if you want - upload your photo and generate now."
- Primary CTA: "Try now"
- Secondary CTA: "Create your doll"

Visual:
- Soft pink gradient background
- Abstract pastel blobs
- Floating UI mockups:
  - mini chat panel
  - mini outfit preview on avatar

Sections:
1. Feature cards (3):
   - AI Stylist Chat
   - Generate Outfit from Vibe
   - Preview on Your Body or Doll
2. How it works (4 steps):
   - Choose vibe
   - Chat with AI
   - Generate outfit
   - Preview instantly
3. Demo strip:
   - small chat block + preview card
4. CTA section:
   - heading: "Start styling now"
   - button: "Try DollFit"
5. Footer:
   - logo + simple links

Must be responsive and visually premium on desktop and mobile.
```

### 1) Entry Page

```text
Create the DollFit entry page (no login).

Header:
- Title: "How do you want to start?"
- Subtitle: "Choose your way"

Main cards (large, clickable):
1. Create your doll
   - "Build your fashion avatar"
   - avatar icon
2. Use your photo (Skip Doll)
   - "Upload your photo and generate outfits now"
   - photo icon
3. Quick start
   - "Try instantly with sample doll"
   - lightning icon

Design:
- Large rounded cards
- Hover lift + glow
- Clear selected state

Bottom note:
- "No login required"
- Add one inline quick link under cards: "Skip doll and start from photo"
```

### 2A) Create Doll

```text
Create a static "Create your doll" page.

Layout:
- Left panel: live doll preview
- Right panel: controls

Sections:
1. Body:
   - height slider
   - weight slider
   - body type chips: slim, balanced, curvy
2. Skin tone:
   - tone palette picker
3. Hair:
   - style selector
   - color selector
4. Style vibe:
   - feminine, sexy, minimal, casual

Top title:
- "Create your doll"

Bottom actions:
- Primary: "Continue"
- Secondary helper text: "You can edit later"
```

### 2B) Use Photo

```text
Create a static "Use your photo" page.

Top:
- Title: "Use your photo"
- Subtitle: "Try outfits on your real body"

Main:
- Drag-and-drop upload area
- File picker button
- Uploaded preview card state
- Mode badge: "Photo-first / No Doll"

Tools row:
- crop
- zoom
- reset

Safety note:
- "Your face will not be copied. Photo is used for styling preview only."

Bottom:
- Primary button: "Generate outfit now"
- Secondary button: "Create doll instead"
```

### 2C) Photo-Only Instant Start (Skip Doll)

```text
Create a one-screen "Photo Instant Start" page for users who skip doll.

Top:
- Title: "Generate from your photo"
- Subtitle: "No doll needed. Start instantly."

Layout:
- Left: uploaded photo preview
- Right: quick controls card

Quick controls:
1. Current vibe chips:
   - Soft Pink
   - Sexy Night
   - Minimal Clean
   - Cool Girl
   - Experimental
2. Prompt input:
   - placeholder: "Describe the outfit you want..."
3. Occasion chips:
   - cafe
   - date night
   - party
   - office chic
4. Boldness slider:
   - safe -> bold

Bottom actions:
- Primary: "Generate now"
- Secondary: "Open full chat"

Note:
- Keep this page ultra-fast and lightweight
- This is the shortest path to first wow preview
```

### 3) Base Identity

```text
Create a quick Base Identity onboarding page.

Title:
"Tell us about your style"

Fast chip-based groups:
1. Colors you like
2. Colors you avoid
3. Style preference:
   - feminine
   - minimal
   - sexy
   - casual
4. Experiment level:
   - safe
   - medium
   - bold
5. Makeup comfort:
   - light
   - medium
   - strong

Design:
- Keep this page fast and lightweight
- No long form inputs
- Chips with strong selected states

Bottom:
- Primary button: "Continue"
```

### 4) Current Vibe Selection

```text
Create a "Current vibe" page.

Title:
"What vibe are you feeling today?"

Grid cards:
- Soft Pink
- Sexy Night
- Minimal Clean
- Cool Girl
- Experimental

Each card:
- aesthetic image background
- vibe name
- glow hover
- clear selected state

Bottom:
- text input: "Describe your vibe"
- button: "Continue"
```

### 5) AI Stylist Chat (Core)

```text
Create the core AI Stylist chat page.

Layout:
- Main chat column:
  - user bubbles
  - AI bubbles
  - clean readable spacing
- Right context panel:
  - current vibe summary
  - base identity summary
  - mini palette chips

Composer:
- placeholder: "Tell me what you want to wear..."
- send button

Suggested prompts:
- "I want sexy but not too much"
- "I like pink but not girly"
- "I want to try new colors"

Design target:
- This must feel like the core screen of the app
- Bright premium chat-first styling
```

### 6) Style Direction

```text
Create a "Your style direction" result page.

Top:
- Title: "Your style direction"
- Short AI summary text

Sections:
1. Style summary
2. Color palette chips
3. Key items list
4. Outfit option cards:
   - Option A: safe
   - Option B: bold
   - Option C: experimental

Each option card includes:
- short description
- "Why this fits you"

Bottom actions:
- Primary: "Generate outfit"
- Secondary: "Use my clothes (coming soon)"
```

### 7) Generate Outfit

```text
Create the outfit generation page.

Top:
- Title: "Generate your outfit"

Main:
- Large hero preview area

Below:
- 2 to 3 generated outfit options

Side controls:
- color change
- refine prompt input

Bottom actions:
- "Regenerate"
- "Use this look"
```

### 8) Preview

```text
Create the preview page for final look.

Main:
- Large outfit preview image (photo or doll)

Toggle:
- Photo
- Doll

If Doll selected:
- scene options chips:
  - cafe
  - beach
  - night

Bottom actions:
- "Refine"
- "Save look"

Design:
- immersive but clean
- image-first layout
```

### 9) Refine Loop

```text
Create the refine loop page/state.

Layout:
- Left: current preview
- Right: refine controls

Controls:
- input: "What to change?"
- quick chips:
  - less sexy
  - brighter colors
  - more minimal
  - more bold

History strip:
- previous 3 versions as mini thumbnails

Bottom actions:
- "Apply refine"
- "Save this version"
- "Back to chat"
```

---

## D) Consistency Guard (Run After Each Page)

```text
Polish this page to match DollFit Mua 1 design system.

Checklist:
- Keep sakura palette only
- Keep the same nav/body/footer shell
- Keep corner radius scale consistent
- Keep button and chip styles consistent
- Keep spacing rhythm consistent
- Keep typography hierarchy consistent
- Keep no-login Mua 1 scope
- Improve mobile layout quality
- Ensure visible focus and selected states
- Remove dark-mode visuals
- Remove generic SaaS dashboard patterns
```

---

## E) Build Order

Full flow build:
1. Landing
2. Entry
3. Create Doll
4. Use Photo
5. Base Identity
6. Vibe
7. Chat
8. Style Direction
9. Generate Outfit
10. Preview
11. Refine Loop

Fast flow build (Skip Doll, photo-first):
1. Landing
2. Entry
3. Use Photo
4. Photo-Only Instant Start
5. Generate Outfit
6. Preview
7. Refine Loop

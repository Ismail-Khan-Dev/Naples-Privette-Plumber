# Homepage — Privette Plumbing

Single-page homepage with 10 sections plus sticky navigation. The hero features a 3D glass cylinder experience; all other sections are content-driven with scroll-triggered animations.

---

## Section: Hero (3D Cylinder Experience)

**Layout & Style:**
- Full viewport height (100vh), position sticky for the first 200vh of scroll
- Three.js canvas fills the hero viewport as a fixed background (z-index: -1)
- Content centered both horizontally and vertically inside the glass cylinder
- Navigation overlays transparently at top (see Nav section)

**Content inside glass cylinder (z-index above canvas):**

- **Eyebrow label**: "NAPLES' MOST TRUSTED PLUMBER" — Font: Label (DM Sans 12px uppercase, letter-spacing 0.08em), Color: Naples Gold (#F59E0B), Opacity: 0 → fadeIn at 0.3s delay after page load
- **Headline line 1**: "Don't Fret," — Font: Display (Playfair Display 64px, weight 700, line-height 1.05, letter-spacing -0.02em), Color: White (#FFFFFF)
- **Headline line 2**: "Call Privette!" — same styling as line 1
- **Character animation**: Headline reveals character-by-character using GSAP SplitText, stagger 0.04s per character, starts 0.5s after page load. Each character: opacity 0→1, translateY 20px→0, ease power2.out
- **Subheadline**: "Licensed plumbers serving Naples & Collier County. Open 24 hours. Honest pricing." — Font: Body (DM Sans 17px, weight 400, line-height 1.75), Color: Silver Gray (#94A3B8), max-width 520px, centered, Opacity: 0 → fadeIn at 0.6s delay (after headline completes)
- **CTA Row**: Two buttons side by side, centered, gap 16px, margin-top 32px, Opacity: 0 → fadeIn at 0.9s delay
  - **Primary CTA**: "Book a Plumber →" — Purple fill (#5B21A8), white text, DM Sans 14px weight 500, padding 14px 28px, border-radius 4px. Hover: background #6D28D9, scale 1.02, transition 0.2s ease. Click: smooth-scroll to booking section
  - **Secondary CTA**: "Call (239) 596-5533" — Transparent background, 1px solid rgba(255,255,255,0.5) border, white text, same font/size/padding as primary. Hover: background rgba(255,255,255,0.1). href: tel:+12395965533
- **Trust micro-line**: "★ 4.3/5 Google Rating · 43 Reviews · Licensed · 24/7" — Font: Mono (JetBrains Mono 11px, uppercase, letter-spacing 0.1em), Color: Silver Gray (#94A3B8), margin-top 24px, Opacity: 0 → fadeIn at 1.2s delay

**Time-of-day text adaptation:**
As scroll progresses 0%→100%, the background cycles through night→dawn→day→dusk. During the day phase (scroll 45%-80%), hero text colors automatically switch for readability:
- Headline: White → Dark Navy (#0F172A), transition over 0.1 progress window
- Subheadline: Silver Gray → #475569
- Secondary CTA border: rgba(255,255,255,0.5) → rgba(15,23,42,0.3)
- Secondary CTA text: White → Dark Navy
- Primary CTA remains unchanged (purple fill, white text)
- Trust micro-line: Silver Gray → #64748B

**Glass cylinder behavior on scroll:**
- Cylinder visible for first 150vh of scroll (while hero sticky)
- At 150vh-200vh: cylinder dissolves — vertices displace outward with noise, opacity fades 1→0
- At 170vh: HTML navigation transitions to solid Deep Purple (#2E1065) with box-shadow
- After 200vh: hero unsticks, normal content scrolling begins

**Interactions:**
- Mouse/touch: lens sphere follows cursor with lerp 0.08 smoothing, creating magnification refraction on cylinder surface
- Scroll velocity: droplet particle wave amplitude increases proportional to scroll velocity (calm when not scrolling)
- Reduced motion: disable droplet animation (show static sphere), disable lens follow, disable cylinder dissolution (instant fade), set fixed daytime phase

---

## Section: Navigation Bar

**Layout & Style:**
- Fixed position, full width, height 72px desktop / 60px mobile
- z-index: 100
- Content: logo left (24px padding), links center, CTA right (24px padding)

**Three states driven by scroll:**

| Scroll Range | Background | Text Color | Shadow |
|-------------|------------|------------|--------|
| 0-150vh | Transparent | White | None |
| 150-170vh | Glass material (from cylinder particles) | White | None |
| 170vh+ | Solid Deep Purple (#2E1065) | White | 0 2px 20px rgba(0,0,0,0.15) |

**Content:**
- **Logo**: "PRIVETTE" — Font: DM Sans 20px weight 700, Color: White, letter-spacing 0.15em. On scroll 170vh+: scale to 0.9, transition 0.3s
- **Links** (desktop only, ≥1024px): "Services" · "Reviews" · "Areas" · "About" — Font: Nav (DM Sans 14px weight 500), Color: White, opacity 0.85. Hover: opacity 1, underline offset 4px, transition 0.2s. Gap between links: 32px
- **Emergency badge**: "24/7" — Naples Gold (#F59E0B) pill, padding 4px 10px, border-radius 12px, Font: Label (11px uppercase), Color: White. Positioned immediately left of CTA
- **CTA**: "Book Now" — Purple fill (#5B21A8), white text, DM Sans 14px weight 500, padding 12px 24px, border-radius 4px. Hover: #6D28D9, scale 1.02

**Mobile (≤768px):**
- Logo left, hamburger icon right (two horizontal lines, 24px wide, 2px stroke, White)
- Full-screen overlay on open: Deep Purple (#2E1065) background, links stacked vertically centered
- Mobile nav links: Font: H2 (Playfair Display 48px), Color: White, staggered fadeIn 0.1s each
- Emergency badge + CTA at bottom of overlay
- Overlay enter: fadeIn 0.3s. Exit: fadeOut 0.2s

**Animations:**
- State transitions: background-color 0.5s ease, box-shadow 0.5s ease
- Logo scroll shrink: transform 0.3s ease

---

## Section: Trust Bar (Infinite Marquee)

**Layout & Style:**
- Full width, 64px height
- Background: Light Gray (#E2E8F0)
- 1px top border: rgba(91, 33, 168, 0.1) (purple tint)
- 1px bottom border: rgba(91, 33, 168, 0.1)
- Overflow: hidden
- Single row of items scrolling horizontally

**Marquee content (seamless loop):**
Items separated by a small purple dot (●, Color: Brand Purple #5B21A8, 6px diameter, margin 0 24px):

"★ 4.3 Google Rating" · "Licensed Plumber — Collier County" · "Open 24 Hours" · "Serving Naples, FL" · "Honest Pricing — No Surprise Bills" · "Background-Checked Technicians" · "43 Verified Google Reviews" · "Don't Fret, Call Privette!" · "Professional & Conscientious" · "Responsive Scheduling"

- Font: Mono (JetBrains Mono 11px, uppercase, letter-spacing 0.1em), Color: Dark Navy (#0F172A)
- Vertical padding: 24px (centers text vertically)
- Animation speed: 40px/s, CSS translateX, continuous loop
- Duplicate content 3x for seamless loop (content width must exceed viewport width)

**Hover:** Marquee animation pauses (animation-play-state: paused)

**Entrance animation:**
- Section fades in: opacity 0→1, duration 0.5s, triggered at 90% viewport entry

---

## Section: Services Grid

**Layout & Style:**
- Background: White (#FFFFFF)
- Content max-width: 1200px, centered, horizontal padding 24px
- Vertical padding: 120px desktop / 64px mobile

**Header (centered, margin-bottom 64px):**
- **Eyebrow**: "WHAT WE DO" — Font: Label (DM Sans 12px uppercase, letter-spacing 0.08em), Color: Brand Purple (#5B21A8), margin-bottom 16px
- **Headline**: "Every Plumbing Problem. One Trusted Team." — Font: H2 (Playfair Display 48px, weight 700, line-height 1.1), Color: Dark Navy (#0F172A), margin-bottom 16px
- **Subheadline**: "From leaky faucets to full pipe replacement — Privette does it right the first time, every time." — Font: Body (DM Sans 17px, weight 400, line-height 1.75), Color: Silver Gray (#94A3B8), max-width 600px, centered

**Grid:**
- CSS Grid: 4 columns desktop (≥1024px), 2 columns tablet (768-1023px), 1 column mobile (≤767px)
- Gap: 24px

**8 Service Cards:**

Each card:
- White background (#FFFFFF)
- 1px solid Light Gray (#E2E8F0) border
- Border-radius: 8px
- Padding: 32px
- Position: relative (for emergency badge)

Card content:
- **Icon**: 40px × 40px SVG line-art, Color: Brand Purple (#5B21A8), stroke-width 1.5px, margin-bottom 20px
- **Title**: Font: H3 (DM Sans 24px, weight 600, line-height 1.3), Color: Dark Navy (#0F172A)
- **Description**: Font: Body (DM Sans 15px, weight 400, line-height 1.6), Color: Silver Gray (#94A3B8), margin-top 12px, max 2 lines
- **Link**: "Learn More →" — Font: Label (DM Sans 12px uppercase), Color: Brand Purple (#5B21A8), margin-top 20px, display inline-block. Hover: underline

**Card 1 — Emergency Plumbing (priority card):**
- Icon: Lightning bolt + wrench SVG
- Title: "Emergency Plumbing"
- Description: "Any hour, any day — we answer and we show up. Emergency response for Naples & Collier County."
- **Amber badge** (position absolute, top-right, 12px from edges): "24/7 EMERGENCY" — Naples Gold (#F59E0B) background, white text, Font: Label, padding 6px 12px, border-radius 4px

**Card 2 — Drain Cleaning:**
- Icon: Drain swirl SVG
- Title: "Drain Cleaning & Unclogging"
- Description: "Clogged drains cleared fast with professional-grade hydro jetting and snake equipment."

**Card 3 — Water Heater Services:**
- Icon: Water heater with flame SVG
- Title: "Water Heater Services"
- Description: "Installation, repair, and replacement of all water heater makes and models — same-day available."

**Card 4 — Leak Detection:**
- Icon: Water drop + magnifying glass SVG
- Title: "Leak Detection & Repair"
- Description: "Stop small leaks before they become big bills. Precision detection, clean repair, no guesswork."

**Card 5 — Faucet & Fixture:**
- Icon: Faucet SVG (matches logo style)
- Title: "Faucet & Fixture Installation"
- Description: "Gerald installed 3 faucets — spotless, neat, done right. Our customers say it best."

**Card 6 — Shower & Valve:**
- Icon: Shower head SVG
- Title: "Shower & Valve Repair"
- Description: "Shower valve replacement and all bathroom plumbing — handled with a conscientious approach every time."

**Card 7 — Pipe Repair:**
- Icon: Connected pipes SVG
- Title: "Pipe Repair & Replacement"
- Description: "Old, burst, or corroded pipes repaired and replaced with full warranty. No shortcuts."

**Card 8 — Commercial:**
- Icon: Building outline SVG
- Title: "Commercial Plumbing"
- Description: "Restaurant, office, and commercial property plumbing for Naples and surrounding Collier County businesses."

**Card hover state (desktop only):**
- Card lifts: translateY(-8px)
- Left border appears: 3px solid Brand Purple (border-left transitions from transparent to #5B21A8)
- Icon: purple fill overlay at 15% opacity
- Box-shadow: 0 12px 40px rgba(91, 33, 168, 0.08)
- Transition: 0.3s ease-out

**Entrance animations (GSAP ScrollTrigger):**
- Header (eyebrow → headline → subheadline): fadeIn + translateY(20px→0), stagger 0.1s, triggered at 80% viewport
- Cards: fadeIn + translateY(40px→0), stagger 0.08s per card, triggered when grid top hits 85% viewport. Duration 0.6s, ease: power2.out

---

## Section: Why Privette (Dark)

**Layout & Style:**
- Full width, background: Deep Purple (#2E1065)
- Content max-width: 1200px, centered, horizontal padding 24px
- Vertical padding: 120px desktop / 64px mobile
- Two-column: left 50% image, right 50% content (stacks on mobile: image first, then content)
- Gap: 64px

**Left column — Image:**
- Professional photograph of uniformed plumber doing clean, precise work (Asset #2)
- Aspect ratio: 4:5 (portrait)
- Border-radius: 8px
- Gradient overlay on left edge: linear-gradient(to right, #2E1065 0%, transparent 30%) — blends into section background
- Parallax effect: translateY at 0.3x scroll speed (image moves slower than scroll)

**Right column:**
- **Eyebrow**: "WHY PRIVETTE" — Font: Label (DM Sans 12px uppercase), Color: Naples Gold (#F59E0B), margin-bottom 16px
- **Headline**: "The Naples Plumber That People Actually Recommend" — Font: H2 (Playfair Display 48px, weight 700), Color: White (#FFFFFF), margin-bottom 16px
- **Subheadline**: "43 Google reviews. Consistent themes: honest, professional, fair, and done right. Here's what that means in practice." — Font: Body (DM Sans 17px), Color: Silver Gray (#94A3B8), margin-bottom 48px

**6 Differentiator blocks** (stacked vertically, gap 24px):

Each block:
- Flex row: icon (32px) + content
- Icon: 32px circle, Brand Purple (#5B21A8) fill (slightly lighter than background — use #7C3AED), white icon inside, margin-right 16px
- Title: Font: H3 (DM Sans 20px, weight 600), Color: White, margin-bottom 4px
- Description: Font: Body (DM Sans 15px, weight 400, line-height 1.6), Color: Silver Gray (#94A3B8)

1. **Honest Pricing — Every Time**: "Our customers mention it in 4 separate reviews. The quote you get is the price you pay. Zero hidden charges."
2. **Licensed & Fully Insured**: "Fully licensed and insured in the state of Florida. Your home is protected from the moment we arrive."
3. **Open 24 Hours — No Exception**: "Burst pipe at 2AM in Naples? Call (239) 596-5533. We answer. We show up. We fix it."
4. **Conscientious, Neat Technicians**: "Our team respects your home. Uniforms, clean tools, and a job site cleaner when we leave than when we arrived."
5. **Responsive Scheduling**: "Quick to book, quick to arrive. We know your time matters and we treat your schedule accordingly."
6. **Repeat Customers Say It All**: "We've used Privette Plumbing several times — they're always courteous, professional, and thorough." — James B., Naples

**Stats row** (below differentiators, margin-top 64px, full width of right column):
- Horizontal flex, 4 items evenly spaced, text-align center
- Divider: 1px solid rgba(255,255,255,0.1) vertical lines between stats

| Stat | Number | Label |
|------|--------|-------|
| Google Reviews | 43+ | Google Reviews |
| Avg. Rating | 4.3★ | Avg. Rating |
| Hours | 24/7 | Hours Available |
| Satisfaction | 100% | Satisfaction Goal |

- Number: Font: Display (Playfair Display 64px, weight 700), Color: White
- Label: Font: Mono (JetBrains Mono 11px, uppercase), Color: Silver Gray (#94A3B8)

**Entrance animations:**
- Left image: fadeIn + translateX(-30px→0), duration 0.8s, triggered at 75% viewport
- Right content blocks: fadeIn + translateY(30px→0), stagger 0.1s per block, triggered at 80% viewport
- Stats numbers: countUp from 0 to final value, 1.2s duration, ease: power2.out, triggered at 20% viewport entry

---

## Section: Reviews

**Layout & Style:**
- Full width, background: Brand Purple (#5B21A8)
- Content max-width: 1200px, centered, horizontal padding 24px
- Vertical padding: 120px desktop / 64px mobile

**Header (centered, margin-bottom 64px):**
- **Eyebrow**: "CUSTOMER REVIEWS" — Font: Label, Color: Naples Gold (#F59E0B), margin-bottom 16px
- **Headline**: "What Naples Homeowners Say About Privette" — Font: H2 (Playfair Display 48px), Color: White
- **Subheadline**: "43 verified Google reviews. Here's a sample." — Font: Body (DM Sans 17px), Color: Silver Gray (#94A3B8)

**Featured review card** (full width, margin-bottom 64px):
- White background (#FFFFFF)
- Border-radius: 12px
- Padding: 48px
- Box-shadow: 0 8px 40px rgba(0,0,0,0.1)

Card content:
- **Quotation mark**: "❝" — 72px, Color: Brand Purple (#5B21A8), opacity 0.2, position absolute top-left (24px from edges)
- **Review text**: "We've used Privette Plumbing several times and they have always been courteous, professional and thorough. Pricing was fair. We will use them again!" — Font: Body (DM Sans 20px, weight 400, italic, line-height 1.6), Color: Dark Navy (#0F172A), max-width 800px
- **Attribution**: "— James Bianchi, Naples, FL" — Font: H3 (DM Sans 18px, weight 600), Color: Dark Navy, margin-top 24px
- **Google badge**: "★★★★★ Google Verified" — Font: Label (DM Sans 12px), Color: Success Green (#16A34A), margin-top 8px

**Review carousel** (3 cards visible desktop, 1 mobile):
- Track container: overflow hidden
- Cards arranged horizontally, gap 24px
- Auto-advance: every 5 seconds
- Manual controls: left/right arrows + dot indicators

**4 Review cards:**

Each card:
- White background
- Border-radius: 8px
- Padding: 32px
- Min-height: 220px

Card content:
- **Stars**: "★★★★★" — Naples Gold (#F59E0B), 16px, margin-bottom 16px
- **Quote**: Font: Body (DM Sans 17px, italic, line-height 1.6), Color: Dark Navy (#0F172A)
- **Attribution**: Font: Label (DM Sans 12px), Color: Silver Gray (#94A3B8), margin-top 16px

Card A:
- Quote: "I highly recommend Privette Plumbing for their excellent service and prices."
- Attribution: "Verified Google Review · Naples, FL"

Card B:
- Quote: "Fantastic job replacing a Shower Valve. Very conscientious Plumber."
- Attribution: "Verified Google Review · Naples, FL"

Card C:
- Quote: "Gerald did a great job putting in 3 new faucets. Very neat worker. Highly recommend."
- Attribution: "Bill Mangeney · Local Guide · Naples, FL"

Card D:
- Quote: "We needed work done quickly and Privette delivered."
- Attribution: "Verified Google Review · Naples, FL"

**Carousel controls:**
- **Left arrow**: 40px circle, Light Gray (#E2E8F0) background, Dark Navy chevron-left icon, position absolute left -20px (vertically centered). Hover: White background
- **Right arrow**: Same styling, position absolute right -20px, chevron-right icon
- **Dot indicators**: 8px circles, gap 8px, centered below carousel (margin-top 32px). Inactive: Light Gray (#E2E8F0). Active: White. Transition: 0.3s
- Card width on desktop: calc(33.333% - 16px)
- Card width on mobile: 100% (1 card visible)

**Hover on card:** translateY(-4px), box-shadow: 0 8px 24px rgba(0,0,0,0.08), transition 0.2s

**Trust badges** (below carousel, centered, margin-top 48px):
- "Google: 4.3/5 · 43 Reviews" — White background pill, border-radius 20px, padding 10px 24px, Font: Label, Color: Dark Navy
- "Don't Fret, Call Privette!" — Naples Gold (#F59E0B) pill, same sizing, Font: Label, Color: White
- Gap between badges: 16px

**Entrance animations:**
- Featured card: fadeIn + scale(0.95→1), duration 0.6s, ease: power2.out
- Carousel cards: staggered fadeIn from right (translateX 30px→0), 0.15s per card
- Trust badges: fadeIn, 0.3s delay after carousel

---

## Section: How It Works

**Layout & Style:**
- Background: White (#FFFFFF)
- Content max-width: 1200px, centered, horizontal padding 24px
- Vertical padding: 120px desktop / 64px mobile

**Header (centered, margin-bottom 80px):**
- **Eyebrow**: "OUR PROCESS" — Font: Label, Color: Brand Purple (#5B21A8), margin-bottom 16px
- **Headline**: "Getting Fixed Has Never Been This Simple" — Font: H2 (Playfair Display 48px), Color: Dark Navy (#0F172A), margin-bottom 16px
- **Subheadline**: "Four steps from your call to a working pipe — and a clean floor." — Font: Body (DM Sans 17px), Color: Silver Gray (#94A3B8)

**Step timeline:**
- Desktop: horizontal row of 4 steps, connected by line
- Mobile: vertical stack, connected by line

**Connecting line:**
- Desktop: 2px height, Light Gray (#E2E8F0), horizontal, positioned behind step circles (centered vertically on circles), spans from first to last circle
- Mobile: 2px width, vertical, same positioning
- **Active fill**: Brand Purple (#5B21A8), animates progressively as user scrolls. Fill percentage tied to ScrollTrigger progress (0% at section enter → 100% at section center)

**4 Steps** (equal width on desktop, full width stacked on mobile):

Each step:
- Text-align: center (desktop), left (mobile)
- Position: relative

Step structure:
- **Circle**: 64px diameter, 2px border. Active: Brand Purple fill, white number. Inactive: White fill, Brand Purple border, Brand Purple number
- **Number**: Font: Mono (JetBrains Mono 14px, weight 600), positioned centered in circle
- **Title**: Font: H3 (DM Sans 24px, weight 600), Color: Dark Navy, margin-top 24px
- **Description**: Font: Body (DM Sans 17px, weight 400, line-height 1.6), Color: Silver Gray (#94A3B8), margin-top 12px, max-width 260px, centered (desktop) / full width (mobile)

Step 1:
- Number: "01"
- Icon: Phone/Calendar (32px SVG, Brand Purple, above circle)
- Title: "Call or Book Online"
- Description: "Call (239) 596-5533 or fill our quick form — 24 hours a day. We confirm your appointment within minutes, not hours."

Step 2:
- Number: "02"
- Icon: Van + Clock (32px SVG)
- Title: "We Arrive on Time"
- Description: "Our uniformed plumber arrives in your service window. Expect a courtesy call 30 minutes before we get there."

Step 3:
- Number: "03"
- Icon: Clipboard + Checkmark (32px SVG)
- Title: "Upfront Quote — No Surprises"
- Description: "We diagnose the problem and give you a flat-rate price before touching anything. You approve before we begin."

Step 4:
- Number: "04"
- Icon: Shield + Star (32px SVG)
- Title: "Fixed, Guaranteed, Clean"
- Description: "We fix it right, clean up completely, and leave you with a written guarantee. Then we follow up."

**CTA** (centered, margin-top 64px):
- "Book Your Appointment →" — Primary CTA (Purple fill #5B21A8, white text, DM Sans 14px weight 500, padding 14px 32px, border-radius 4px). Hover: #6D28D9, scale 1.02. Click: smooth-scroll to booking section

**Scroll-driven line fill:**
- As section scrolls into view (top of section at 90% viewport → top at 40% viewport), the connecting line fills with Brand Purple progressively
- Each step's circle fills (completes) as the fill line reaches its center
- Step descriptions fadeIn as their circle completes

**Entrance animations:**
- Steps stagger in from left to right (desktop) / top to bottom (mobile), 0.2s per step
- Each step: fadeIn + translateY(30px→0)

---

## Section: Booking / Contact

**Layout & Style:**
- Background: Light Gray (#E2E8F0)
- Content max-width: 1200px, centered, horizontal padding 24px
- Vertical padding: 120px desktop / 64px mobile

**Header (full width, centered, margin-bottom 64px):**
- **Headline**: "Ready? Let's Fix It." — Font: H2 (Playfair Display 48px), Color: Dark Navy (#0F172A), margin-bottom 16px
- **Subheadline**: "Book online, call us directly, or chat now. We're available 24 hours a day, 7 days a week." — Font: Body (DM Sans 17px), Color: Silver Gray (#94A3B8)

**Two-column layout** (desktop: left 55% form, right 45% contact. Mobile: stacked — phone card first, then form):
- Gap: 48px

**Left column — Quick Booking Form:**
- Card: White background, border-radius 12px, padding 40px, box-shadow: 0 4px 20px rgba(0,0,0,0.05)

Form fields (stacked, gap 16px):

1. **Your Name**
   - Label: "Your Name" — Font: Label (DM Sans 12px uppercase), Color: Dark Navy, margin-bottom 6px
   - Input: type="text", full width, height 48px, border 1px Light Gray (#E2E8F0), border-radius 4px, padding 0 16px, Font: Body (DM Sans 17px)
   - Focus: border-color Brand Purple (#5B21A8), box-shadow: 0 0 0 3px rgba(91, 33, 168, 0.1)
   - Placeholder: "Full name"

2. **Phone Number**
   - Label: "Phone Number" — same styling
   - Input: type="tel", same styling. Shows numeric keypad on mobile
   - Placeholder: "(239) 555-0000"

3. **Service Needed**
   - Label: "Service Needed" — same styling
   - Select dropdown: same border/height/padding styling
   - Options: "Select a service..." (disabled, selected), "Emergency Plumbing", "Drain Cleaning", "Water Heater", "Faucet / Fixture", "Pipe Repair", "Shower / Valve", "Commercial", "Other"
   - Dropdown arrow: chevron-down, Color: Silver Gray

4. **Urgency**
   - Label: "How urgent is this?" — same styling
   - Radio group: horizontal flex, gap 12px
   - Each radio: hidden input + styled label
     - Label: padding 10px 20px, border 1px Light Gray, border-radius 20px, Font: Body (DM Sans 14px), Color: Dark Navy, cursor pointer
     - Selected: Brand Purple border, Brand Purple background at 10% opacity, text Brand Purple
   - Options: "Emergency — ASAP", "Today", "This Week"

5. **Brief Description** (optional)
   - Label: "Brief Description (optional)" — same styling
   - Textarea: 3 rows, full width, same border/height/padding styling, resize: vertical
   - Placeholder: "Tell us about the problem..."

**Submit button:**
- "Send My Request →" — Full width, height 56px, Brand Purple (#5B21A8) fill, white text, Font: DM Sans 16px weight 600, border-radius 4px, margin-top 8px
- Hover: #6D28D9, transition 0.2s
- Loading state: spinner icon replaces text
- Success state: background Success Green (#16A34A), text "Request Sent ✓"

**Below button:**
- "We respond within 15 minutes during business hours. For emergencies: call (239) 596-5533 immediately." — Font: Mono (JetBrains Mono 11px), Color: Silver Gray (#94A3B8), text-align center, margin-top 16px

**Right column — Direct Contact:**

**Phone card** (margin-bottom 24px):
- Border: 2px solid Brand Purple (#5B21A8)
- Border-radius: 12px
- Padding: 32px
- Background: White

Card content:
- **Phone icon**: 32px, Brand Purple, margin-bottom 16px
- **Phone number**: "(239) 596-5533" — Font: H3 (DM Sans 28px, weight 700), Color: Dark Navy, display block. href: tel:+12395965533
- **Description**: "Emergency? Call right now — answered 24/7" — Font: Body (DM Sans 17px), Color: Silver Gray, margin-top 8px
- Hover: background rgba(91, 33, 168, 0.03), transition 0.2s

**Hours card** (margin-bottom 24px):
- Background: White
- Border-radius: 8px
- Padding: 24px
- Border: 1px Light Gray

Card content:
- **Clock icon**: 24px, Silver Gray, margin-bottom 12px
- **Title**: "Hours" — Font: H3 (DM Sans 18px, weight 600), Color: Dark Navy, margin-bottom 12px
- **Schedule**:
  - "Mon–Fri: 7:00 AM – 9:00 PM" — Font: Body (DM Sans 15px), Color: Silver Gray
  - "Saturday: 8:00 AM – 6:00 PM" — same
  - "Sunday: 8:00 AM – 5:00 PM" — same
  - Margin between lines: 4px
- **Emergency note**: "Emergency Line: 24/7 Always Open" — Font: Label (DM Sans 12px), Color: Success Green (#16A34A), margin-top 12px

**Location card** (margin-bottom 24px):
- Same card styling as Hours

Card content:
- **Map pin icon**: 24px, Silver Gray, margin-bottom 12px
- **Title**: "Service Area" — Font: H3 (DM Sans 18px, weight 600), Color: Dark Navy, margin-bottom 12px
- **Address**: "3808 Exchange Ave, Naples, FL 34104" — Font: Body (DM Sans 15px, weight 600), Color: Dark Navy
- **Google Map embed**: iframe, 100% width, 200px height, border-radius 4px, margin-top 12px. Map centered on 3808 Exchange Ave, Naples, FL
- **Service area note**: "Serving all of Collier County, FL" — Font: Label, Color: Silver Gray, margin-top 12px

**Live chat CTA:**
- "Chat with us now →" — Font: Label (DM Sans 12px, uppercase), Color: Brand Purple (#5B21A8). Hover: underline

**Mobile sticky call bar** (visible only ≤768px):
- Fixed position, bottom 0, full width, height 64px
- Background: Brand Purple (#5B21A8)
- z-index: 100
- Content: Phone icon (white, 24px) + "(239) 596-5533" (white, DM Sans 18px weight 600), centered
- href: tel:+12395965533
- Disappears when footer enters viewport (GSAP ScrollTrigger: trigger footer, start "top bottom")

**Form submission:**
- Endpoint: Formspree (action="https://formspree.io/f/YOUR_FORM_ID", method="POST")
- On submit: button enters loading state (spinner), then success state
- Success message appears below form: "We'll call you within 15 minutes. For emergencies, call (239) 596-5533 now." — Font: Body, Color: Success Green
- On error: "Something went wrong. Please call us directly at (239) 596-5533." — Color: #DC2626

**Entrance animations:**
- Form card: fadeIn + translateY(30px→0) + translateX(-20px→0), duration 0.7s, ease: power2.out
- Contact cards: fadeIn + translateY(30px→0) + translateX(20px→0), stagger 0.15s per card
- Mobile call bar: slideUp from bottom (translateY 100%→0), 0.4s, delay 1s after page load

---

## Section: Footer

**Layout & Style:**
- Full width, background: #0F172A (nearly black navy)
- Content max-width: 1200px, centered, horizontal padding 24px
- Vertical padding: 80px top, 40px bottom

**4-column grid** (desktop ≥1024px), 2-column (tablet 768-1023px), 1-column (mobile ≤767px):
- Gap: 48px

**Column 1 — Brand:**
- **Wordmark**: "PRIVETTE" — Font: DM Sans 20px, weight 700, Color: White, letter-spacing 0.15em
- **Tagline**: "Don't Fret, Call Privette!" — Font: Body (DM Sans 17px), Color: Silver Gray (#94A3B8), italic, margin-top 12px
- **Description**: "Naples' trusted licensed plumber" — Font: Body (DM Sans 15px), Color: Silver Gray, margin-top 8px
- **License**: "Licensed Plumber · Collier County, FL" — Font: Mono (JetBrains Mono 11px), Color: Silver Gray, margin-top 16px

**Column 2 — Services:**
- **Header**: "Services" — Font: H3 (DM Sans 18px, weight 600), Color: White, margin-bottom 20px
- **Links** (stacked, gap 10px):
  - Emergency Plumbing
  - Drain Cleaning
  - Water Heater Services
  - Leak Detection
  - Faucet & Fixture
  - Shower & Valve
  - Pipe Repair
  - Commercial Plumbing
- Each link: Font: Body (DM Sans 15px), Color: Silver Gray (#94A3B8). Hover: White, transition 0.2s

**Column 3 — Company:**
- **Header**: "Company" — same styling
- **Links**:
  - About Privette
  - Our Team
  - Service Area
  - Reviews
  - Contact Us
  - Privacy Policy
- Same link styling as Column 2

**Column 4 — Contact:**
- **Header**: "Contact" — same styling
- **Phone**: "(239) 596-5533" — Font: Body (DM Sans 17px, weight 600), Color: Brand Purple (#5B21A8), href: tel:+12395965533, display block, margin-bottom 8px. Hover: underline
- **Email**: "info@privetteplumbing.com" — Font: Body (DM Sans 15px), Color: Silver Gray, display block, margin-bottom 8px. href: mailto:info@privetteplumbing.com
- **Address**: "3808 Exchange Ave, Naples, FL 34104" — Font: Body (DM Sans 15px), Color: Silver Gray, display block, margin-bottom 16px
- **Social icons** (horizontal, gap 16px):
  - Facebook (24px icon)
  - Google (24px icon)
  - Instagram (24px icon)
  - Color: Silver Gray. Hover: White, transition 0.2s

**Bottom bar** (full width, border-top 1px #1E293B, margin-top 48px, padding-top 24px):
- Flex row: copyright left, links right (stacks on mobile)
- **Copyright**: "© 2025 Privette Plumbing, Inc. All rights reserved." — Font: Mono (JetBrains Mono 11px), Color: Silver Gray (#94A3B8)
- **Links**: "Privacy Policy · Terms of Service" — Font: Mono, Color: Silver Gray. Hover: White. Gap: 24px

**Entrance animations:**
- Footer columns: fadeIn + translateY(20px→0), stagger 0.1s per column, triggered at 90% viewport
- Bottom bar: fadeIn, 0.3s delay

---

## Global Interactions Summary

### Smooth Scroll
- Library: Lenis with lerp 0.15
- Synced with GSAP ScrollTrigger: `lenis.on('scroll', ScrollTrigger.update)`
- Disabled for `prefers-reduced-motion: reduce`

### Scroll-Triggered Animations (default pattern)
- All content sections use GSAP ScrollTrigger
- Default entrance: opacity 0→1, translateY(30px→0)
- Duration: 0.6s, ease: power2.out
- Trigger: element top hits 80% of viewport
- Stagger between siblings: 0.1s

### Hero Sticky
- Hero: `position: sticky` for first 200vh
- 3D canvas: fixed behind content during sticky phase
- Time-of-day cycle: progresses with scroll 0%→100%
- At 200vh: hero unsticks, normal flow resumes
- During sticky: cylinder + droplet + lens all active

### Navigation States
- 0-150vh: transparent, white text
- 150-170vh: 3D glass transition from cylinder particles
- 170vh+: solid Deep Purple (#2E1065), box-shadow

### Button Hovers
- Primary (purple): bg #5B21A8 → #6D28D9, scale 1.02, 0.2s
- Secondary (outlined): bg transparent → rgba(255,255,255,0.1), 0.2s
- Text links: underline offset 4px, 0.2s

### Card Hovers
- Service cards: translateY(-8px), left border accent 3px purple, shadow 0 12px 40px rgba(91,33,168,0.08), 0.3s
- Review cards: translateY(-4px), shadow, 0.2s

### Mobile Call Bar
- Fixed bottom, 64px, full width, Brand Purple bg
- White phone icon + "(239) 596-5533"
- Only on ≤768px
- Disappears when footer enters viewport

### Reduced Motion
- Disable droplet animation (static sphere)
- Disable cylinder dissolution (instant fade)
- Disable lens follow
- Disable parallax effects
- Set fixed daytime phase
- Keep scroll-triggered fades (no translateY)

---

## Responsive Summary

| Breakpoint | Layout Changes |
|-----------|---------------|
| ≥1440px | Full layout, 4-col services, 2-col Why Privette, 3-col reviews, 4-col footer, cylinder radius 2.5 |
| 1024-1439px | 2-col services, same otherwise, cylinder radius 2.3 |
| 768-1023px | 1-col services, stacked Why Privette, 1-col reviews, 2-col footer, cylinder radius 2.0, lens hidden |
| ≤767px | 1-col everything, hero headline 36px, mobile nav overlay, floating call bar, cylinder radius 2.0 height 5.0, lens hidden, carousel 1 card |

---

## Assets Used

| Section | Asset ID | Description |
|---------|----------|-------------|
| Why Privette | #2 | Plumber at work photo |
| Services | #3-#11 | Optional supporting images (SVG icons primary) |
| Booking | Google Maps embed | 3808 Exchange Ave, Naples, FL |

---

## SEO Requirements

- **Title**: "Privette Plumbing, Inc. \| Naples Plumber \| 24/7 Emergency Service"
- **Meta description**: "Licensed plumbers serving Naples, FL and Collier County. Open 24 hours. Honest pricing. Call (239) 596-5533 or book online — Don't Fret, Call Privette!"
- **Schema**: LocalBusiness (PlumbingContractor subtype) + AggregateRating (4.3, 43 reviews) + 8 Service schemas + FAQPage
- **All phone numbers**: `tel:+12395965533` format
- **Canonical**: `https://privetteplumbinginc.com`
- **OG image**: 1200×630 branded purple card with logo + tagline

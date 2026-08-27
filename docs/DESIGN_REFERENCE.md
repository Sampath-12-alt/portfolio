# Visual Design Reference Specification

This document details the visual design system, styling guidelines, and structural rules required to reproduce the portfolio design of the reference site.

---

## 1. Core Visual Style & Aesthetics

* **Vibe:** Minimal, editorial, engineering-focused, warm, and friendly. It incorporates a clean, structured geometric layout coupled with hand-drawn illustration assets.
* **Constraints (Strict Avoidance):**
  * NO glassmorphism
  * NO neon colors or glows
  * NO gradients (except where extremely subtle micro-transitions are required)
  * NO heavily rounded corners (e.g. no full pill-shapes for cards/badges)
  * NO generic SaaS dashboard styling
  * NO excessive or distracting animations

---

## 2. Color Palette System

The portfolio utilizes a highly curated color scheme based on these precise tokens:

* **Page Background:** `#FBF9E8` (Warm cream/off-white)
* **Primary Text / Backgrounds:** `#263548` (Dark navy)
* **Primary Accent:** `#36A7A0` (Teal)
* **Secondary Accent:** `#FF5B5F` (Coral/red)
* **Card Background:** `#FFFFFF` (Pure white)
* **Muted Text / Accents:** `#687383` (Muted gray-blue)
* **Border Lines:** `#D9DDE0` (Thin, light-gray border)

---

## 3. UI Primitives Styling

### 3.1 Buttons
* **General:** Every button must look physical and click/depress visually upon press.
* **Borders:** Bold, dark navy borders.
* **Shadows:** Hard offset shadows using dark navy (`#263548`), e.g., `hard-shadow-sm` or `hard-shadow-md`.
* **Variants:**
  * **Primary:** Teal (`#36A7A0`) background, dark navy text, dark border, hard offset shadow.
  * **Secondary:** Coral (`#FF5B5F`) background, dark navy text, dark border, hard offset shadow.
  * **Outline:** Transparent background, teal border, teal text, hard offset shadow.

### 3.2 Cards
* **General:** Used to present projects, education, and experiences.
* **Background:** Solid white (`#FFFFFF`).
* **Borders:** Thin border (`#D9DDE0` or `#263548` depending on context).
* **Radius:** Moderate border-radius (e.g. `8px` to `12px`). Never overly rounded.
* **Shadows:** Hard offset shadow in dark navy.
* **Padding:** Generous internal padding (e.g., `p-6` or `p-8` on desktop).

### 3.3 Badges
* **General:** Compact, clean label representations (e.g., for technologies).
* **Radius:** Slightly rounded (e.g., `4px`), never full pill styling.
* **Variants:** Default, Teal, and Coral.

---

## 4. Page Layout & Structure

### 4.1 Persistent Navigation & Overlays
* **Top Navbar:** Semi-transparent dark navy header fixed at the top of the viewport. Fades/changes opacity slightly on scroll.
* **Left Social Rail:** Vertically aligned, fixed sidebar containing clean SVG icons (GitHub, LinkedIn, Instagram) and a single vertical line, resting on the bottom left.
* **Right Section Indicator:** Vertical set of 6 navigation dots fixed on the right margin. Active dot highlights in teal and scales up.
* **Right Vertical Email:** Rotated, vertical email address link fixed along the right margin.

### 4.2 Projects Layout
* **Featured Projects:**
  * Rendered as large horizontal layout cards spanning full width.
  * Features a visual mockup/illustration alongside a "Featured Project" tag, name, description, tags, and link icons.
* **Other Projects:**
  * Rendered as a responsive 3-column desktop grid.
  * Cards include Title, Link, Description, a thin separating line, and technology tag listings.
* **Currently Building Status:**
  * Active/uncompleted projects must prominently feature a custom status badge reading "Currently Building" or "Under Construction" to visually differentiate them from completed works.

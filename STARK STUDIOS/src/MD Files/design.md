# System Specification: Neo-Brutalist Design Philosophy & Tokens (`Design.md`)

## 1. Visual Manifesto & Core Values
This document serves as the absolute visual blueprint for **STARK__STUDIO**. If any design assistant or LLM experiences context drift, these rules override standard UI practices. Neo-Brutalisim rejects corporate minimalism, smooth gradients, and subtle drop shadows. It embraces raw layout geometry, intentional structural exposure, high contrast, and tactile responsiveness.

### Core Visual Principles
1. **Structural Truth**: UI boxes are containers. Do not hide them. Outline them.
2. **Tactile Physics**: Elements do not "fade" or "glow." They drop down, clip, shift, and simulate click physics using hard coordinate offsets.
3. **Intentional Clashing**: High-contrast, vibrant color palettes are combined with structural off-white or deep slate bases to maximize visual hierarchy.
4. **Asymmetric Grid Dominance**: Layout structures lean heavily into staggered flex boxes, unbalanced grid arrangements, and bold vertical/horizontal dividing rows.

---

## 2. Geometry & Spacing Directives
* **Border System**: 
  * Master UI Cards, Navbars, Hero modules: `border: 4px solid #000000;`
  * Secondary Tags, dynamic pills, form inputs: `border: 2px solid #000000;`
* **Shadow Matrix (Zero Blur)**: Shadows must look like solid duplicated blocks offset along the X and Y axes.
  * Primary Canvas Cards: `box-shadow: 6px 6px 0px #000000;`
  * Small interactive triggers: `box-shadow: 3px 3px 0px #000000;`
  * Active pressed down state: `box-shadow: 0px 0px 0px #000000; transform: translate(6px, 6px);`
* **Border Radius**: Absolute zero (`border-radius: 0px;`). A strict industrial grid requires hard sharp angles. Exception: `border-radius: 4px;` can be utilized exclusively on tags to create a subtle vintage comic feel if desired.
* **Layout Padding / Margin Rhythm**: Built upon hard 8px increments: `8px`, `16px`, `24px`, `32px`, `48px`, `64px`. Never use fluid custom numbers outside this spatial grid.

---

## 3. Typography Hierarchy
Headers act as physical structural elements on the screen. Pack them tight and heavy.

* **Display Font (Hero Headers)**: `Space Grotesk`, `Impact`, `Arial Black`. 
  * Weights: `800` or `900`. 
  * Styling: `text-transform: uppercase; letter-spacing: -0.03em; line-height: 0.95;`
* **Subheading Font (Cards, Form Headings)**: `Syne`, `Arial Black`. 
  * Weights: `700`.
  * Styling: `text-transform: uppercase; letter-spacing: -0.01em;`
* **Body/System Font (Paragraphs, Code blocks)**: `Space Mono`, `Helvetica Neue`, `Arial`.
  * Weights: `400` or `500`.
  * Styling: `line-height: 1.6; letter-spacing: 0px;`

---

## 4. Multi-Theme Color Matrices
Themes switch instantly by assigning a `data-theme` attribute to the root HTML node.

### Theme Palette Matrix Specs:
1. **Default: "Cyberpunk Acid"** (`data-theme="cyberpunk"`)
   * `--theme-bg`: `#F4F4F0` (Warm Canvas Cream)
   * `--theme-card-bg`: `#FFFFFF`
   * `--theme-text`: `#000000`
   * `--theme-primary`: `#ADFF2F` (Acid Neon Lime)
   * `--theme-secondary`: `#00E5FF` (Electric Shock Cyan)
   * `--theme-accent`: `#FF6B35` (Hot Tangerine)

2. **Variant: "Retro Pulp"** (`data-theme="retro-pulp"`)
   * `--theme-bg`: `#FFF2CC` (Comic Strip Pale Yellow)
   * `--theme-card-bg`: `#FFFFFF`
   * `--theme-text`: `#111111`
   * `--theme-primary`: `#FFD966` (Pop Gold)
   * `--theme-secondary`: `#F44336` (Pop Red)
   * `--theme-accent`: `#3F51B5` (Classic Inked Blue)

3. **Variant: "Tokyo Dark"** (`data-theme="tokyo-dark"`)
   * `--theme-bg`: `#121214` (Deep Slate Core)
   * `--theme-card-bg`: `#1A1A1E`
   * `--theme-text`: `#FFFFFF`
   * `--theme-primary`: `#00FF66` (Terminal Phosphor Green)
   * `--theme-secondary`: `#9D4EDD` (Synthwave Purple)
   * `--theme-accent`: `#FF0055` (Cyber Magenta)
   * *Critical Core Shift*: Invert borders & shadows from `#000000` to `#FFFFFF`.

4. **Variant: "Mono Stark"** (`data-theme="monochrome"`)
   * `--theme-bg`: `#FFFFFF` (Raw Gallery White)
   * `--theme-card-bg`: `#FFFFFF`
   * `--theme-text`: `#000000`
   * `--theme-primary`: `#EAEAEA` (Structural Silver)
   * `--theme-secondary`: `#000000` (Absolute Solid Ink)
   * `--theme-accent`: `#888888` (Mid Gray Frame)
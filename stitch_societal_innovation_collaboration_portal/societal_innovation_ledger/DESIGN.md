---
name: Societal Innovation Ledger
colors:
  surface: '#fcf9ef'
  surface-dim: '#dddad0'
  surface-bright: '#fcf9ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3e9'
  surface-container: '#f1eee4'
  surface-container-high: '#ebe8de'
  surface-container-highest: '#e5e2d9'
  on-surface: '#1c1c16'
  on-surface-variant: '#44474d'
  inverse-surface: '#31312a'
  inverse-on-surface: '#f4f1e7'
  outline: '#75777e'
  outline-variant: '#c5c6ce'
  surface-tint: '#505f7b'
  primary: '#05152e'
  on-primary: '#ffffff'
  primary-container: '#1b2a44'
  on-primary-container: '#8391b1'
  inverse-primary: '#b8c7e8'
  secondary: '#a33c2f'
  on-secondary: '#ffffff'
  secondary-container: '#ff816e'
  on-secondary-container: '#741910'
  tertiary: '#001a0d'
  on-tertiary: '#ffffff'
  tertiary-container: '#00311c'
  on-tertiary-container: '#5e9e79'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e3ff'
  primary-fixed-dim: '#b8c7e8'
  on-primary-fixed: '#0b1b35'
  on-primary-fixed-variant: '#384762'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#83251a'
  tertiary-fixed: '#aef1c8'
  tertiary-fixed-dim: '#93d5ad'
  on-tertiary-fixed: '#002111'
  on-tertiary-fixed-variant: '#095133'
  background: '#fcf9ef'
  on-background: '#1c1c16'
  surface-variant: '#e5e2d9'
typography:
  display-lg:
    fontFamily: Newsreader
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Newsreader
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
  headline-sm:
    fontFamily: Newsreader
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-mono:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  stat-lg:
    fontFamily: IBM Plex Mono
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin: 32px
  ledger-row: 48px
---

## Brand & Style
The design system is rooted in the aesthetic of high-level civil service, archival registries, and official government gazettes. It rejects modern digital trends like "softness" and "vibrancy" in favor of **Institutional Formalism**. The interface should feel like an immutable record—precise, authoritative, and enduring.

The visual style is a hybrid of **Minimalism** and **Governmental Classicism**. It utilizes a "flat-stack" architecture where hierarchy is established through line weights and typographic scale rather than depth or shadows. Whitespace is used not for "airiness," but for clarity and legislative structure.

## Colors
The palette is derived from physical registry materials: aged paper, ink, and wax seals. 

- **Registry Paper (#EDEAE0):** Used for the global background to reduce eye strain and provide a historical, tactile feel.
- **Ink Navy (#1B2A44):** The primary color for headers, sidebars, and high-level navigation. It represents authority.
- **Seal Vermilion (#A23B2E):** Reserved for primary actions and "Urgent" or "Official" status stamps. Use sparingly.
- **Ledger Green (#2F6F4E) & Copper Plaque (#A6743D):** Functional colors for categorizing University and Industry sectors respectively.
- **Warm Grey-Beige (#C9C3B4):** The exclusive color for all 1px hairline dividers and borders.

## Typography
The typographic system establishes a clear distinction between "The Narrative" and "The Data."

- **Headings (Newsreader):** Use for page titles and section headers. Its serif nature evokes legal documents and newspapers. Maintain a restrained scale to avoid a "marketing" feel.
- **Body & UI (Public Sans):** Use for all functional text, inputs, and descriptions. It is highly legible and provides a neutral, institutional tone.
- **Data (IBM Plex Mono):** Use for ID numbers, timestamps, statistical data, and table row numbers. The monospaced nature reinforces the "registry ledger" theme.

## Layout & Spacing
The layout follows a **Fixed-Width Professional Grid** (1280px max-width) centered on the screen. 

- **Structure:** Use a 12-column grid with 24px gutters. 
- **The Hairline Rule:** Instead of using margin or padding to separate sections, use a horizontal 1px divider in `#C9C3B4`.
- **Ledger Density:** Tables and lists should use a strict 48px row height to mimic a physical ledger book.
- **Mobile:** Transition to a single-column fluid layout with 16px side margins. All serif headers should scale down by 20% on mobile devices.

## Elevation & Depth
This design system uses **Zero Elevation**. 

- **No Shadows:** Do not use box-shadows or blurs to indicate depth.
- **Tonal Layering:** To distinguish the sidebar or a secondary panel, use a subtle shift to a slightly darker or lighter version of the neutral palette, but the primary method of separation is the 1px hairline border.
- **Overlays:** Modals should be flat, defined by a 1.5px solid border in Navy Ink, with a dimming backdrop of 40% opacity (no blur).

## Shapes
The shape language is rigid and disciplined.
- **Max Radius:** No element should ever exceed a 6px corner radius.
- **Standard UI:** 4px radius for buttons and input fields.
- **Hard Edges:** Containers and Dividers should remain at 0px (sharp) to maintain the "document" aesthetic.

## Components

### Header (The Letterhead)
The global header must resemble an official letterhead. It features a centered or left-aligned emblem placeholder, the portal name in Newsreader, and a full-width 1px hairline divider at the bottom.

### Buttons (The Action)
- **Primary:** Solid Ink Navy or Seal Vermilion fill. White text. 4px radius.
- **Secondary:** 1.5px outline in Ink Navy. No fill. 4px radius.
- **Interactions:** On hover, primary buttons darken by 10%. No "glows" or "lifts."

### Status Markers (The Ink Stamp)
Status indicators (e.g., "Approved", "Pending") should look like ink stamps. Use a 1px border of the status color, small caps IBM Plex Mono text, and a very light background tint of the same color.

### Tables (The Ledger)
- **Header:** Background in `#C9C3B4` at 20% opacity. Bold IBM Plex Mono labels.
- **Rows:** 1px bottom border only. No zebra striping. 
- **Indexing:** The first column should always be a row index (01, 02, 03) in IBM Plex Mono.

### Inputs (The Form)
Input fields should be flat with a 1px border in Warm Grey-Beige. On focus, the border changes to Ink Navy. No inner shadows. Labels must be positioned above the field in Public Sans Bold, 12px.
---
name: "Topografía & Arquitectura QC — Precision Field & Spatial System"
description: "A minimalist architectural and engineering design system combining Architectural Navy Blue, Warm Ochre Bronze, crisp serif-and-sans typography, tabular measurement data, and frosted glass surfaces for commercial enterprises and private property owners."
---

## Overview

**Topografía & Arquitectura QC** bridges high-precision land surveying and contemporary architectural design. The interface serves two distinct audiences—large infrastructure/commercial enterprises and individual residential landowners—with equal clarity and authority.

The design movement is **Minimalist Architectural & Engineering**: generous whitespace, crisp `1px` structural hairlines, subtle topographic contour linework, frosted glass telemetry/spec layers, tabular measurement typography, and a restrained light-mode palette anchored by deep Architectural Navy and Warm Ochre Bronze.

## Colors

The palette pairs **Architectural Navy** (`#162B49` / `#1C314F`) with **Warm Ochre Bronze** (`#785930` / `#9E7B4F`) over crisp architectural paper surfaces (`#FBF9FC` and `#FFFFFF`), creating authoritative tonal contrast and topographic depth directly aligned with the QC brand mark.

- **Primary:** Architectural Navy (`#162B49`, container `#1C314F`) for primary brand moments, active navigation/tab states, institutional enterprise tracks, and high-contrast technical showcase bands.
- **Secondary:** Warm Ochre Bronze (`#785930`, brand `#9E7B4F`) for high-intent quote CTAs, residential/precision markers, and active accents.
- **Surface & Neutral:** Crisp white (`#FFFFFF`) and cool mineral paper tiers (`#FBF9FC`, `#F5F3F6`) separated by `1px` `outline-variant` (`#C4C6CE`) hairlines.

```yaml
colors:
  brand-navy: "#162B49"
  brand-bronze: "#9E7B4F"
  light:
    primary: "#162B49"
    on-primary: "#FFFFFF"
    primary-container: "#1C314F"
    on-primary-container: "#FFFFFF"
    secondary: "#785930"
    on-secondary: "#FFFFFF"
    secondary-container: "#FED3A0"
    on-secondary-container: "#2A1800"
    tertiary: "#231300"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#3E2600"
    on-tertiary-container: "#FFDDB4"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9FC"
    on-background: "#1B1B1E"
    surface: "#FBF9FC"
    surface-dim: "#DBD9DC"
    surface-bright: "#FBF9FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F6"
    surface-container: "#EFEDF0"
    surface-container-high: "#E9E7EA"
    surface-container-highest: "#E3E2E5"
    on-surface: "#1B1B1E"
    surface-variant: "#E1E2EB"
    on-surface-variant: "#44474E"
    outline: "#74777E"
    outline-variant: "#C4C6CE"
    inverse-surface: "#303033"
    inverse-on-surface: "#F2F0F3"
    inverse-primary: "#B3C7ED"
  dark:
    primary: "#B3C7ED"
    on-primary: "#1C314F"
    primary-container: "#162B49"
    on-primary-container: "#D5E3FF"
    secondary: "#E9BF8E"
    on-secondary: "#442B06"
    secondary-container: "#60441D"
    on-secondary-container: "#FFEEDD"
    tertiary: "#E9C08A"
    on-tertiary: "#442B03"
    tertiary-container: "#3E2600"
    on-tertiary-container: "#FFDDB4"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E5"
    surface: "#121316"
    surface-dim: "#121316"
    surface-bright: "#39393C"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1B1B1E"
    surface-container: "#1F1F22"
    surface-container-high: "#292A2C"
    surface-container-highest: "#343537"
    on-surface: "#E3E2E5"
    surface-variant: "#44474E"
    on-surface-variant: "#C4C6CE"
    outline: "#8E9098"
    outline-variant: "#44474E"
    inverse-surface: "#E3E2E5"
    inverse-on-surface: "#303033"
    inverse-primary: "#4B5F80"
```

## Typography

A three-role architectural pairing balances editorial presence with field-manual legibility:

- **Display & Headlines (`Playfair Display`):** Used for `display-lg`, `display-md`, `headline-lg`, `headline-md`, and `title-lg` to establish architectural authority.
- **UI & Body (`Raleway`):** Used for `title-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, and `label-md` across navigation, descriptions, forms, and buttons.
- **Technical Metadata (`Spline Sans Mono`):** Used for `mono-sm` coordinates (`WGS84 / UTM-14N`), tolerances (`±2.0 mm`), and deliverable formats (`DWG, LAS, RVT, IFC`).

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Raleway"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The application shell pairs a **persistent `288px` (`lg:w-72`) left architectural rail** on desktop (`>= 1024px`) with a `max-w-5xl` editorial content column. On mobile (`390px`), the rail collapses into a sticky top bar with a toggleable navigation drawer.

- **Section Layouts:** Alternate light mineral paper bands (`bg-light-surface`, `bg-light-surface-container-low`) with dark Architectural Navy technical showcase bands (`bg-light-primary text-light-on-primary`), separated by `1px` `border-light-outline-variant` hairlines.
- **Image Proportions:** Use `aspect-[16/10]` for project spreads, service field photos, 3D viewport, and renders; use `h-72 md:h-96` for full-bleed hero photography. Always pair photography with subtle frosted dark-glass caption badges (`glass-dark`) rather than heavy card frames.
- **Responsive Behavior:** Multi-column splits (`md:grid-cols-2`, `lg:grid-cols-12`, `md:divide-x`) collapse cleanly to single-column stacks on mobile with `16px` (`gutter-md`) to `24px` (`gutter-lg`) padding and zero horizontal overflow.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-md: 64px
  section-lg: 96px
  page-margin: 48px
```

## Navigation & Button Styles

- **Navigation Rail:** Frosted translucent white (`bg-light-surface-container-lowest/85 backdrop-blur-md`) with `Home`, `Services`, `Projects`, and `3D Viewer` links, a full-width primary `Request a quote` CTA, and a stacked `Direct engineering desk` footer (email and phone on separate lines). All four pages share an identical 4-destination footer (`Home`, `Services`, `Projects`, `3D Viewer`).
- **Primary Button:** `rounded` (`6px`), `bg-light-secondary text-light-on-secondary`, hover `bg-light-tertiary`, `px-gutter-lg py-gutter-md` (or `py-gutter-sm` in compact panels).
- **Secondary Button:** `rounded` (`6px`), `border border-light-outline-variant bg-light-surface-container-lowest text-light-primary`, hover `border-light-primary`.
- **Dark-Surface Pill:** `glass-pill` (`rgba(255,255,255,0.14)` + `backdrop-filter: blur(12px)`) on dark Architectural Navy sections.
- **Interactive Tabs & Filters:** `rounded-md` (`12px`), active state in `bg-light-primary text-light-on-primary border-light-primary`, inactive state in `bg-light-surface-container-low text-light-on-surface border-light-outline-variant`.

## Elevation & Depth

Hierarchy relies on **Tonal Layers**, **1px Hairline Dividers**, and **Restrained Glassmorphism**:

- **Glass Light (`.glass-light`):** Frosted mineral-white (`rgba(251, 249, 252, 0.80)`, `blur(18px)`) with specular highlight border for unified split panes, technical spec panels, and quote intake forms.
- **Glass Dark (`.glass-dark`):** Frosted Architectural Navy (`rgba(22, 43, 73, 0.78)`, `blur(18px)`) for floating photo telemetry badges and dark-band equipment/deliverables bars.
- **Background Linework:** Subtle `5%–7%` opacity topographic contour lines and architectural elevation sketches in section margins—never overlapping primary text.

## Shapes

Corner radii are **architecturally restrained**: `4px` (`sm`) for imagery and inline tags, `6px` (`DEFAULT`) for buttons and inputs, `12px` (`md`) for tabs and media frames, and `16px` (`lg`) for frosted glass panels.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, calibrated, and purposeful. Interactive hover and focus transitions complete within `150ms` (`state-change`), image hover zoom (`scale(1.03)`) and arrow shifts (`translateX(4px)`) ease smoothly, and all motion honors `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, clear, and approachable—speaking fluently to civil engineers and corporate developers without alienating private homeowners.
- **Capitalisation:** Sentence case for headings, form labels, and buttons; uppercase reserved strictly for compact `mono-sm` coordinate or discipline tags.
- **Numbers & units:** Always use `tabular-nums` for project metrics, tolerances (`±2.0 mm`), hectares, square meters, and turnaround times.

## Components

Component implementations live as individual HTML sticker sheet files in `components/`.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

# Sorvant Design System Export

This directory exports the exact color palette, typography scale, elevation shadows, and UI patterns from `sorvant-website` (`app/globals.css` & `app/layout.tsx`) for use in the **Laravel + React + Inertia** application.

## Files in This Export

- [`app.css`](./app.css) — Drop-in replacement for `resources/css/app.css` (Tailwind CSS v4).
- [`tokens.json`](./tokens.json) — Machine-readable light/dark colors, shadows, and typography tokens.

---

## 1. Laravel + React + Inertia Setup

### Step 1: Copy `app.css`
Copy `docs/design-system/app.css` into your Laravel project at:
```
resources/css/app.css
```
It is preconfigured with Tailwind CSS v4 `@source` directives for Blade views and `resources/js/**/*.{js,jsx,ts,tsx}`, plus `@theme inline` semantic color mappings (`bg-background`, `bg-surface`, `text-foreground`, `text-body`, `text-muted`, `border-border`, `bg-accent`, `bg-ink`, etc.).

### Step 2: Install Fonts & UI Packages
In your Laravel project:
```bash
npm install @fontsource/geist-sans @fontsource/geist-mono @phosphor-icons/react @base-ui/react
```
Import the fonts in `resources/js/app.tsx` (or `app.jsx`) before rendering Inertia:
```tsx
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/geist-mono/600.css";
```
*(Alternatively, load `Geist` and `Geist Mono` from Google Fonts in `resources/views/app.blade.php`.)*

### Step 3: Configure `resources/views/app.blade.php`
Add `color-scheme` support and the base body classes so light/dark mode and typography match seamlessly:
```html
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="h-full antialiased">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light dark" />
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
  </head>
  <body class="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/15 selection:text-foreground">
    @inertia
  </body>
</html>
```

> **Manual Theme Toggle (Optional):** `app.css` uses CSS `light-dark()` keyed off `color-scheme`. If your app includes a light/dark switcher, toggle `class="light"` or `class="dark"` on `<html>`—all semantic tokens will update automatically.

---

## 2. Color System

All colors are restricted to neutral greys/blacks/whites and strategic cobalt blue accents.

| Semantic Token (Tailwind Class) | Light Value | Dark Value | Usage |
| --- | --- | --- | --- |
| `--background` (`bg-background`) | `#ffffff` | `#090a0c` | Page canvas |
| `--surface-card` (`bg-surface`) | `#ffffff` | `#111317` | Cards, inputs, dialogs, elevated panels |
| `--surface-subtle` (`bg-surface-subtle`) | `#f8fafc` | `#171a20` | Alternate sections, table headers, sidebars |
| `--surface-navy` (`bg-surface-navy`) | `#0b1220` | `#13161c` | Dark navy sections / footer |
| `--border-subtle` (`border-border`) | `#e2e8f0` | `oklch(1 0 0 / 0.08)` | Card borders, dividers, hairlines |
| `--border-strong` (`border-border-strong`) | `#cbd5e1` | `oklch(1 0 0 / 0.14)` | Emphasized borders |
| `--foreground` (`text-foreground`) | `#080b12` | `#f4f4f5` | Headings, primary labels, active items |
| `--text-body` (`text-body`) | `#334155` | `#c4c7cf` | Body copy, navigation links |
| `--text-muted` (`text-muted`) | `#64748b` | `#8c919e` | Secondary descriptions, metadata, table headers |
| `--text-faint` (`text-faint`) | `#94a3b8` | `#5c616e` | Placeholders, disabled/tertiary text |
| `--accent` (`bg-accent`) | `#2563eb` | `#2f6feb` | Primary CTA fills, focus rings, progress bars |
| `--accent-hover` (`hover:bg-accent-hover`) | `#1d4ed8` | `#3b82f6` | Primary CTA hover |
| `--accent-text` (`text-accent-text`) | `#2563eb` | `#6ca0ff` | Links, eyebrows, active icons, subtle badge text |
| `--ink-surface` (`bg-ink`) | `#080b12` | `#f4f4f5` | High-contrast dark/inverted buttons, tooltips, badges |
| `--ink-surface-hover` (`hover:bg-ink-hover`) | `#1e293b` | `#e4e4e7` | Inverted button hover |
| `--ink-foreground` (`text-ink-foreground`) | `#ffffff` | `#090a0c` | Text on `bg-ink` |
| `--backdrop` (`bg-backdrop`) | `#080b12` | `#020305` | Modal/drawer backdrop (`bg-backdrop/60`) |

### Chart & Status Colors
Reference these CSS variables directly in Recharts or SVG props:
- `var(--chart-compliant)` — `#2563eb` (light) / `#3b82f6` (dark)
- `var(--chart-attention)` — `#64748b` (light) / `#94a3b8` (dark)
- `var(--chart-review)` — `#94a3b8` (light) / `#525866` (dark)
- `var(--chart-critical)` — `#0b1220` (light) / `#f4f4f5` (dark)

---

## 3. Typography Roles

Use the `.type-*` utility classes in `app.css` so font size, line-height, weight, and tracking remain consistent:

- `.type-display` — `36px` -> `48px` (`sm`) -> `56px` (`lg`), weight `600`, tracking `-0.015em`
- `.type-section-heading` — `30px` -> `36px` (`sm`), weight `600`, tracking `-0.015em`
- `.type-figure-heading` — `24px`, weight `600`, tracking `-0.015em`
- `.type-dialog-title` — `18px`, weight `600`
- `.type-card-heading` — `16px`, weight `600`
- `.type-list-heading` — `14px`, weight `600`
- `.type-eyebrow` — `12px`, weight `600`, uppercase, tracking `0.05em`

---

## 4. Core Component Patterns

### Buttons
- **Primary Accent:**
  `inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-white transition-[transform,background-color] duration-150 ease-out hover:bg-accent-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]`
- **Secondary / Outline:**
  `inline-flex h-9 items-center justify-center rounded-md border border-border bg-surface px-4 text-sm font-medium text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-surface-subtle motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]`
- **High-Contrast Ink:**
  `inline-flex h-9 items-center justify-center rounded-md bg-ink px-4 text-sm font-medium text-ink-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-ink-hover motion-safe:enabled:active:scale-[0.96] [-webkit-tap-highlight-color:transparent]`

### Inputs
`w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground sm:text-sm placeholder:text-faint focus:border-accent focus:outline-none`

### Cards & Surfaces
- Standard bordered card: `rounded-xl border border-border bg-surface p-6`
- Ring-elevated card (active/selected items): `surface-card-ring rounded-lg bg-surface`
- App shell / dashboard frame: `surface-mockup overflow-hidden rounded-xl bg-surface`

### Status Badges
- **Critical / Dark:** `rounded px-2 py-0.5 text-[11px] font-semibold bg-ink text-ink-foreground`
- **Accent / Active:** `rounded px-2 py-0.5 text-[11px] font-semibold bg-accent/10 text-accent-text`
- **Neutral / Subtle:** `rounded px-2 py-0.5 text-[11px] font-semibold bg-surface-subtle text-muted ring-1 ring-border`

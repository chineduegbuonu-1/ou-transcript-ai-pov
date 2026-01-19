# OU Transcript AI - Design System

## Overview

This design system follows the University of Oklahoma's official brand guidelines while providing a modern, accessible, and themeable component library for the OU Transcript AI application.

## Color Palette

### Primary Colors

#### Oklahoma Crimson (Primary Brand Color)
- **Hex:** `#841617`
- **PANTONE:** 201
- **CMYK:** 0c 100m 65y 44k
- **Usage:** Primary brand color, dominant in compositions, buttons, headers, key UI elements
- **Accessibility:** AAA with white text (9.9:1)

### Neutral Colors

#### Black
- **Hex:** `#000000`
- **CMYK:** 0c 0m 0y 100k
- **Usage:** Primary text, high contrast elements
- **Accessibility:** AAA with white text (21:1)

#### Dark Gray
- **Hex:** `#323232`
- **CMYK:** 0c 0m 0y 90k
- **Usage:** Secondary text, utility footer, borders
- **Accessibility:** AAA with white text (12.8:1)

#### Light Gray
- **Hex:** `#F0F0F0`
- **CMYK:** 0c 0m 0y 5k
- **Usage:** Backgrounds, disabled states, subtle borders

#### White
- **Hex:** `#FFFFFF`
- **CMYK:** 0c 0m 0y 0k
- **Usage:** Backgrounds, text on dark backgrounds, cards

### Accent Colors

#### Dark Crimson
- **Hex:** `#4E0002`
- **PANTONE:** 4102
- **CMYK:** 5c 100m 50y 74k
- **Usage:** Accent linework, hover states, minimal highlights (max 2% of composition)
- **Accessibility:** AAA with white text (15.8:1)

#### Sky
- **Hex:** `#BCDCEB`
- **PANTONE:** 290
- **CMYK:** 25c 1m 0y 0k
- **Usage:** Info states, charts, graphs, active states, minimal highlights (max 2% of composition)
- **Accessibility:** AAA with black text (14.5:1), AA with Oklahoma Crimson (6.9:1)

#### Leaf
- **Hex:** `#8CA57D`
- **PANTONE:** 4206
- **CMYK:** 44c 11m 50y 6k
- **Usage:** Success states, charts, graphs, minimal highlights (max 2% of composition)

#### Stone
- **Hex:** `#BEB4A5`
- **PANTONE:** 4267
- **CMYK:** 20c 24m 27y 1k
- **Usage:** Neutral accents, charts, graphs, minimal highlights (max 2% of composition)

### Semantic Colors

#### Success
- **Primary:** `#8CA57D` (Leaf)
- **Light:** `#A8BF96`
- **Dark:** `#6B8360`

#### Warning
- **Primary:** `#F59E0B`
- **Light:** `#FCD34D`
- **Dark:** `#D97706`

#### Error
- **Primary:** `#DC2626`
- **Light:** `#F87171`
- **Dark:** `#B91C1C`

#### Info
- **Primary:** `#BCDCEB` (Sky)
- **Light:** `#D4E8F3`
- **Dark:** `#8FC4DC`

## Color Usage Guidelines

### Composition Ratios

#### Crimson Dominant
- 62% Oklahoma Crimson
- 13% Dark Gray
- 17% White
- 2% Dark Crimson
- 2% Stone
- 2% Leaf
- 2% Sky

#### Dark Gray Dominant
- 62% Dark Gray
- 30% Oklahoma Crimson
- 2% Dark Crimson
- 2% Stone
- 2% Leaf
- 2% Sky

#### White Dominant
- 75% White
- 17% Oklahoma Crimson
- 2% Dark Crimson
- 2% Stone
- 2% Leaf
- 2% Sky

### Accessibility Requirements

All color combinations must meet WCAG 2.0 AA standards (4.5:1 for normal text, 3:1 for large text).

**Approved Combinations:**
- White text on Oklahoma Crimson (AAA - 9.9:1)
- White text on Black (AAA - 21:1)
- White text on Dark Crimson (AAA - 15.8:1)
- White text on Dark Gray (AAA - 12.8:1)
- Black text on White (AAA - 21:1)
- Black text on Sky (AAA - 14.5:1)
- Oklahoma Crimson text on White (AAA - 9.9:1)
- Dark Gray text on White (AAA - 12.8:1)

## Typography

### Font Families

#### Primary Font
- **Family:** Inter
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- **Usage:** Body text, UI elements, buttons

#### Display Font
- **Family:** Inter Tight
- **Weights:** 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- **Usage:** Headings, hero text, emphasis

### Type Scale

```
- Display: 3.5rem (56px) / Line Height: 1.1 / Weight: 700
- H1: 2.5rem (40px) / Line Height: 1.2 / Weight: 700
- H2: 2rem (32px) / Line Height: 1.25 / Weight: 600
- H3: 1.5rem (24px) / Line Height: 1.3 / Weight: 600
- H4: 1.25rem (20px) / Line Height: 1.4 / Weight: 600
- H5: 1.125rem (18px) / Line Height: 1.4 / Weight: 500
- H6: 1rem (16px) / Line Height: 1.5 / Weight: 500
- Body Large: 1.125rem (18px) / Line Height: 1.6 / Weight: 400
- Body: 1rem (16px) / Line Height: 1.6 / Weight: 400
- Body Small: 0.875rem (14px) / Line Height: 1.5 / Weight: 400
- Caption: 0.75rem (12px) / Line Height: 1.4 / Weight: 400
```

## Spacing System

Based on 4px base unit:

```
- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)
- 2xl: 2.5rem (40px)
- 3xl: 3rem (48px)
- 4xl: 4rem (64px)
- 5xl: 5rem (80px)
- 6xl: 6rem (96px)
```

## Border Radius

```
- none: 0
- sm: 0.25rem (4px)
- md: 0.375rem (6px)
- lg: 0.5rem (8px)
- xl: 0.75rem (12px)
- 2xl: 1rem (16px)
- 3xl: 1.5rem (24px)
- full: 9999px
```

## Shadows

```
- sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
- md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
- lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)
- xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)
- 2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25)
```

## Component Library

### Core Components (Atoms)

1. **Button**
   - Variants: primary, secondary, outline, ghost, link
   - Sizes: sm, md, lg
   - States: default, hover, active, disabled, loading

2. **Input**
   - Types: text, email, password, number, tel, url
   - States: default, focus, error, disabled
   - Features: label, helper text, error message, prefix/suffix icons

3. **Card**
   - Variants: default, elevated, outlined, interactive
   - Features: header, body, footer, image support

4. **Icon**
   - Library: Heroicons or similar
   - Sizes: xs, sm, md, lg, xl
   - Colors: themeable

5. **Badge**
   - Variants: default, primary, success, warning, error, info
   - Sizes: sm, md, lg

6. **Avatar**
   - Sizes: xs, sm, md, lg, xl
   - Features: image, initials, status indicator

7. **Checkbox**
   - States: unchecked, checked, indeterminate, disabled

8. **Radio**
   - States: unchecked, checked, disabled

9. **Switch/Toggle**
   - States: off, on, disabled

10. **Select/Dropdown**
    - Single select, multi-select
    - Searchable option

### Composite Components (Molecules)

1. **Form Field**
   - Combines: Label + Input + Helper Text + Error Message

2. **Search Bar**
   - Input with search icon and clear button

3. **Pagination**
   - Page numbers, prev/next buttons, page size selector

4. **Breadcrumbs**
   - Navigation trail with separators

5. **Alert/Toast**
   - Variants: success, warning, error, info
   - Dismissible option

6. **Modal/Dialog**
   - Header, body, footer
   - Sizes: sm, md, lg, xl, full

7. **Tabs**
   - Horizontal, vertical variants
   - Underline, pills, enclosed styles

8. **Accordion**
   - Single, multiple expansion modes

9. **Table**
   - Sortable columns
   - Pagination
   - Row selection

10. **File Upload**
    - Drag & drop zone
    - File list with progress

### Layout Components (Organisms)

1. **Page Container**
   - Max width constraints
   - Responsive padding

2. **Header/Navigation**
   - Logo, navigation links, user menu
   - Mobile responsive with hamburger menu

3. **Sidebar**
   - Collapsible
   - Navigation items with icons

4. **Footer**
   - Multi-column layout
   - Links, copyright, social media

5. **Empty State**
   - Icon, message, action button

6. **Loading State**
   - Skeleton loaders
   - Spinners

## Theming

### CSS Custom Properties

All components use CSS custom properties for theming:

```css
--ou-color-primary: #841617;
--ou-color-primary-hover: #6b1213;
--ou-color-primary-active: #520e0f;
--ou-color-text-primary: #000000;
--ou-color-text-secondary: #323232;
--ou-color-background: #FFFFFF;
--ou-color-surface: #F0F0F0;
--ou-border-radius: 0.5rem;
--ou-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
```

### Dark Mode Support

While not primary, components should support dark mode:

```css
@media (prefers-color-scheme: dark) {
  --ou-color-background: #1a1a1a;
  --ou-color-surface: #2a2a2a;
  --ou-color-text-primary: #FFFFFF;
  --ou-color-text-secondary: #F0F0F0;
}
```

## Animation & Transitions

### Duration
- Fast: 150ms
- Normal: 200ms
- Slow: 300ms

### Easing
- Default: cubic-bezier(0.4, 0, 0.2, 1)
- In: cubic-bezier(0.4, 0, 1, 1)
- Out: cubic-bezier(0, 0, 0.2, 1)

## Responsive Breakpoints

```
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px
```

## Implementation Notes

1. All components are built as Angular standalone components
2. Components use Tailwind CSS utility classes with custom OU theme
3. Components support both template-driven and reactive forms
4. All interactive components are keyboard accessible
5. ARIA labels and roles are included for screen reader support
6. Components emit events for parent component interaction
7. All components support custom CSS classes via `class` input

## References

- [OU Brand Guidelines - Colors](https://www.ou.edu/brand/creative-platform/design-system/colors)
- [WCAG 2.0 Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)

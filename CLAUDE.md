# Portfolio — Claude Code Instructions

## Stack Summary
- **Framework**: Next.js 15 App Router
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 + CSS custom properties
- **Components**: shadcn/ui (New York style)
- **Design Tokens**: Style Dictionary v5 (`tokens/tokens.json` → `src/styles/tokens.css` + `src/styles/tokens.ts`)
- **Component Library**: Storybook
- **Figma MCP**: ClaudeTalkToFigma (free tier compatible)

---

## Session Start Checklist

**Step 1 — ALWAYS do this first, before anything else:**
> Connect to Figma, channel `siayxcfv`

**Step 2 — Read this file**

**Step 3 — Check current task context**
> Review `.planning/` or open tasks before making changes

---

## Figma MCP

Using **ClaudeTalkToFigma** (free tier compatible).
- Tool prefix: `mcp__ClaudeTalkToFigma__`
- Channel: `siayxcfv`
- Figma file: `https://www.figma.com/design/e4X45oEcXbGx8Hy1f2RFcN/Untitled?node-id=0-1&t=cf5dKsPasYuC1KlY-1` ← replace this when available
- Always inspect Figma nodes before building components
- Export tokens from Figma → `tokens/tokens.json` → run `npx style-dictionary build --config config/style-dictionary.config.js`

---

## Design System Rules

1. **Never hardcode hex values** — always reference CSS token variables (e.g. `var(--token-color-primary)`)
2. **Never use arbitrary Tailwind values** — no `bg-[#6366f1]`, use `bg-primary` or token-mapped utilities
3. **Always reference CSS token variables** for colors, spacing, radius, and shadows
4. **All new components must have a Storybook story** in the same folder (`[name].stories.tsx`)
5. **Follow atomic naming** — Atoms → Molecules → Organisms, mirroring Figma layer structure

---

## File Structure

```
src/
├── app/                          # Next.js App Router
│   ├── globals.css               # Tailwind + token imports + @theme block
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                       # shadcn/ui primitives (do not hand-edit)
│   ├── atoms/
│   │   ├── button/               # index.tsx, types.ts, button.stories.tsx
│   │   ├── badge/
│   │   ├── avatar/
│   │   ├── icon/
│   │   ├── input/
│   │   └── label/
│   ├── molecules/
│   │   ├── card/
│   │   ├── nav-item/
│   │   ├── form-field/
│   │   └── testimonial-card/
│   └── organisms/
│       ├── header/
│       ├── hero/
│       ├── project-grid/
│       ├── contact-form/
│       └── footer/
├── lib/
│   └── utils.ts                  # cn() utility (clsx + tailwind-merge)
└── styles/
    ├── tokens.css                # Auto-generated — do not edit
    └── tokens.ts                 # Auto-generated — do not edit

tokens/
└── tokens.json                   # Source of truth for design tokens

config/
└── style-dictionary.config.js    # Token pipeline config
```

---

## Component Naming Conventions

Mirror Figma's atomic structure exactly:

| Figma Layer Path              | File Path                                      | Export Name          |
|-------------------------------|------------------------------------------------|----------------------|
| Atoms/Button/Primary          | `src/components/atoms/button/index.tsx`        | `Button`             |
| Atoms/Badge/Default           | `src/components/atoms/badge/index.tsx`         | `Badge`              |
| Atoms/Avatar/Default          | `src/components/atoms/avatar/index.tsx`        | `Avatar`             |
| Atoms/Icon/Default            | `src/components/atoms/icon/index.tsx`          | `Icon`               |
| Atoms/Input/Default           | `src/components/atoms/input/index.tsx`         | `Input`              |
| Atoms/Label/Default           | `src/components/atoms/label/index.tsx`         | `Label`              |
| Molecules/Card/Default        | `src/components/molecules/card/index.tsx`      | `Card`               |
| Molecules/NavItem/Default     | `src/components/molecules/nav-item/index.tsx`  | `NavItem`            |
| Molecules/FormField/Default   | `src/components/molecules/form-field/index.tsx`| `FormField`          |
| Molecules/TestimonialCard     | `src/components/molecules/testimonial-card/`   | `TestimonialCard`    |
| Organisms/Header              | `src/components/organisms/header/index.tsx`    | `Header`             |
| Organisms/Hero                | `src/components/organisms/hero/index.tsx`      | `Hero`               |
| Organisms/ProjectGrid         | `src/components/organisms/project-grid/`       | `ProjectGrid`        |
| Organisms/ContactForm         | `src/components/organisms/contact-form/`       | `ContactForm`        |
| Organisms/Footer              | `src/components/organisms/footer/index.tsx`    | `Footer`             |

---

## npm Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run type-check   # TypeScript check (tsc --noEmit)
npm run lint         # ESLint
npm run storybook    # Start Storybook on :6006
npm run build-storybook  # Build Storybook static
```

## Token Regeneration

```bash
npx style-dictionary build --config config/style-dictionary.config.js
```

Run after editing `tokens/tokens.json`.

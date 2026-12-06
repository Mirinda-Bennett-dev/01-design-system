# Mirinda's Design System
> **🚀 [Live Demo](https://01-design-system.vercel.app)**

A living library of reusable UI components built with **React**, **TypeScript**, and **Vite**.
This project demonstrates design-token architecture, theming, and clean component API design.

It's the foundation of my work: my [Analytics Dashboard](https://github.com/Mirinda-Bennett-dev/02-dashboard)
and [portfolio](https://github.com/Mirinda-Bennett-dev/03-portfolio) are built from these components and tokens.

## Features

- **Design tokens** for color, type, spacing, borders, radius and shadows, all in one file
- **Light and dark themes**: same token names, new values ("same labels, new paint"); the choice is remembered and follows the system setting by default
- **Reusable components**: Button, Card, Input, Badge, Theme Toggle
- **Accessible by default**: WCAG AA color contrast in both themes, 44px minimum touch targets, visible keyboard focus, reduced-motion support
- **"Component Kit" look**: chunky outlines, offset shadows, violet and lime accents, Bricolage Grotesque type (self-hosted)

## Design tokens

All tokens live in [`src/styles/tokens.css`](src/styles/tokens.css). Components never use raw colors; they read tokens, so a theme change is a token change.

| Group | Examples |
| ----- | -------- |
| Color | `--color-bg`, `--color-text`, `--color-primary`, `--color-accent`, `--color-positive` |
| Type | `--font-main`, `--text-body`, `--weight-heavy` |
| Shape | `--border-width`, `--radius-md`, `--shadow-pop` |
| Accessibility | `--target-min`, `--focus-ring` |

## Components

| Component   | Purpose                       |
| ----------- | ----------------------------- |
| Button      | Primary and secondary actions |
| Card        | Content containers            |
| Input       | Labeled form fields           |
| Badge       | Labels and statuses (`violet`, `lime`, `plain`) |
| ThemeToggle | Light/dark theme switch       |

## Run Locally

    npm install
    npm run dev

## Author

**Mirinda Bennett** — UI Engineer & Front-End Developer

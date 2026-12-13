# ReadySet.AI Icons

A reusable React and TypeScript SVG icon library for the ReadySet.AI ecosystem.

## Overview

ReadySet.AI Icons provides reusable React components generated from SVG assets.

The repository includes:

- A React and TypeScript icon package.
- An interactive icon explorer.
- Automated SVG-to-React component generation.
- Icon validation and tests.

## Features

- 1,173 SVG icon assets.
- 19 icon categories.
- Reusable React components.
- Customizable icon size and color.
- Configurable stroke width where supported by the original SVG.
- TypeScript declarations.
- Interactive icon catalog.
- Search, category filtering and sorting.
- Pagination.
- Icon preview and code copying.

## Technology Stack

- React 19
- TypeScript
- Next.js
- Tailwind CSS 4
- SVGR
- SVGO
- pnpm Workspaces
- Vitest
- GitHub Actions

## Repository Structure

```text
readyset-icons/
├── apps/
│   └── catalog/          # Interactive Next.js catalog
├── assets/
│   └── svg/              # Original SVG assets
├── docs/                 # Project documentation
├── packages/
│   └── icons/            # React icon library
├── scripts/              # Icon generation scripts
├── tests/                # Automated tests
├── CONTRIBUTING.md
└── README.md
```

## Getting Started

### Requirements

- Node.js >= 24
- pnpm 11.1.2

### Installation

```bash
git clone <repository-url>
cd readyset-icons
pnpm install
```

### Start the catalog

```bash
pnpm dev
```

The catalog runs locally using Next.js.

### Build the project

```bash
pnpm build
```

This command:

1. Generates React icon components.
2. Builds the icon package.
3. Builds the catalog.

### Run tests

```bash
pnpm test
```

### Run type checks

```bash
pnpm typecheck
```

## Icon Package

Package name:

`@readyset-ai/icons`

Example usage:

```tsx
import { User01Icon } from "@readyset-ai/icons";

export default function Example() {
  return <User01Icon size={24} color="#2563eb" />;
}
```

Icons also support CSS classes:

```tsx
<User01Icon className="size-6 text-blue-500" />
```

The package is not published yet.

## Icon Explorer

The interactive catalog allows developers and designers to:

- Browse icons by category.
- Search icons by component name.
- Sort icons alphabetically.
- Preview icons with custom size and color.
- Inspect component details.
- Copy import statements and JSX examples.

Keyboard shortcut:

- `Ctrl + K` on Windows/Linux.
- `Cmd + K` on macOS.

## Documentation

See the [documentation index](docs/README.md).

- [Icon Explorer](docs/icon-explorer.md)
- [Development Guide](docs/development.md)
- [Icon Sources and Licensing](docs/icon-sources.md)
- [Contributing Guidelines](CONTRIBUTING.md)

## Project Status

Early development.

The icon package builds locally and the catalog is under active development.

The npm package has not been published.

## Licensing

The original SVG assets may originate from multiple sources.

Their licensing and redistribution rights have not yet been fully verified.

Do not publish or redistribute the icon package until the applicable licenses and permissions have been reviewed.

See [Icon Sources and Licensing](docs/icon-sources.md).

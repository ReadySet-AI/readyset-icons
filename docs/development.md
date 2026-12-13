# Development Guide

## Requirements

- Node.js >= 24
- pnpm 11.1.2

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd readyset-icons
```

Install dependencies:

```bash
pnpm install
```

## Project Structure

| Path             | Description                  |
| ---------------- | ---------------------------- |
| `apps/catalog`   | Next.js icon catalog         |
| `packages/icons` | React icon component library |
| `assets/svg`     | Original SVG files           |
| `scripts`        | Icon generation scripts      |
| `tests`          | Automated tests              |
| `docs`           | Documentation                |

## Available Commands

### Start catalog

```bash
pnpm dev
```

### Generate icon components

```bash
pnpm generate
```

### Build icon package

```bash
pnpm build:icons
```

### Build entire project

```bash
pnpm build
```

The build process runs:

1. SVG icon generation.
2. React icon package compilation.
3. Catalog production build.

### Run tests

```bash
pnpm test
```

### Type checking

```bash
pnpm typecheck
```

## Icon Generation Workflow

Original SVG files are the source of truth.

The generation process converts SVG assets into React components.

Workflow:

1. Add SVG files to the appropriate category under `assets/svg/`.
2. Verify SVG source and redistribution rights.
3. Run the generation script.
4. Review generated React components.
5. Run tests.
6. Run type checks.
7. Build the project.

Run generation:

```bash
pnpm generate
```

Do not manually edit generated React components.

## Icon Package

Package location:

`packages/icons`

Package name:

`@readyset-ai/icons`

Build:

```bash
pnpm --filter @readyset-ai/icons build
```

Type check:

```bash
pnpm --filter @readyset-ai/icons typecheck
```

Build output:

`packages/icons/dist/`

The generated distribution contains JavaScript modules and TypeScript declaration files.

## Catalog

Application location:

`apps/catalog`

Start locally:

```bash
pnpm dev
```

The catalog imports components from `@readyset-ai/icons` and metadata from its generated icon metadata file.

## Development Guidelines

- Preserve original SVG geometry.
- Do not manually edit generated components.
- Keep the icon package independent of Next.js.
- Use TypeScript.
- Avoid unnecessary dependencies.
- Keep changes focused.
- Update documentation when functionality changes.

## Validation Before Pull Requests

Run:

```bash
pnpm generate
pnpm test
pnpm typecheck
pnpm build
```

Review the generated files and ensure there are no unintended changes.

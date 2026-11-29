# ReadySet.AI Icons

Official SVG icon library for the ReadySet.AI ecosystem.

## Overview

ReadySet.AI Icons is a reusable React and TypeScript
icon library based on original SVG assets exported
from Figma.

## Goals

- Preserve original icon geometry.
- Provide reusable React components.
- Support customizable size and color.
- Support configurable stroke width where applicable.
- Support light and dark themes.
- Support CSS and Tailwind CSS.
- Automate icon component generation.
- Provide an interactive icon catalog.
- Support independent package versioning.

## Technology Stack

- React
- TypeScript
- SVG
- SVGR
- SVGO
- Next.js
- Tailwind CSS
- pnpm Workspaces
- Vitest
- GitHub Actions
- GitHub Packages

## Repository Structure

- apps/catalog - Interactive Next.js icon catalog.
- packages/icons - React icon library.
- assets/svg - Original SVG assets from Figma.
- scripts - Icon generation and validation scripts.
- tests - Automated tests.
- docs - Project documentation.

## Architecture

Figma SVG assets are the source of truth.

React components are generated automatically from
the original SVG files.

Generated components must not be edited manually.

The icon package must remain independent of Next.js.

## Planned Package

@readyset-ai/icons

## Planned Usage

    import { User01Icon } from "@readyset-ai/icons";

    <User01Icon size={24} color="#2563eb" />

    <User01Icon className="size-6 text-blue-500" />

## Icon Categories

- Users - In preparation.

Additional categories will be introduced gradually.

## Project Status

Early development.

The package is not published yet.

## License

Original icon licensing and redistribution rights
must be verified before distribution.

This repository is private.

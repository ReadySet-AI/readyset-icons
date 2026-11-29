# AI Agent Instructions

## Project Identity

Project: ReadySet.AI Icons

Repository: ReadySet-AI/readyset-icons

Planned package: @readyset-ai/icons

## Primary Objective

Build a reusable, scalable and maintainable SVG
icon library for React and TypeScript.

## Source of Truth

Original SVG files are stored in assets/svg/.

Original SVG geometry must be preserved.

Never recreate existing icons from screenshots
when original SVG assets are available.

Never modify original SVG assets without explicit
approval.

## Architecture Rules

- Keep the icon package independent of Next.js.
- Use Next.js only for the interactive catalog.
- Generate React components automatically.
- Keep generation deterministic.
- Do not edit generated components manually.
- Keep dependencies minimal.
- Avoid unnecessary runtime dependencies.

## SVG Rules

- Preserve the original viewBox.
- Preserve original path geometry.
- Preserve original proportions.
- Preserve strokeLinecap and strokeLinejoin.
- Preserve original default stroke width.
- Use currentColor for monochrome icons.
- Preserve intentional multicolor designs.
- Do not remove fill="none" where required.
- Preserve masks, gradients and clipping paths.
- Handle SVG IDs safely.
- Reject unsafe SVG content.

## React Component Rules

- Use TypeScript.
- Use PascalCase component names.
- Use the Icon suffix.
- Support standard SVG props.
- Support size.
- Support color.
- Support className.
- Support strokeWidth where applicable.
- Support accessible naming.
- Decorative icons must be hidden from assistive
  technology by default.
- Avoid unnecessary client components.
- Support React Server Components where possible.
- Use named exports.

## Naming Examples

- user-01.svg -> User01Icon
- user-check-01.svg -> UserCheck01Icon
- face-smile.svg -> FaceSmileIcon
- users-plus.svg -> UsersPlusIcon

## Generation Rules

- Generate components from original SVG assets.
- Generate category exports automatically.
- Generate the root export file automatically.
- Detect duplicate component names.
- Validate SVG files before generation.
- Do not silently overwrite conflicting icons.
- Report generation errors clearly.

## Testing Rules

Verify:

- SVG validity.
- Original geometry preservation.
- Component rendering.
- Default properties.
- Custom size.
- Custom color.
- CSS class support.
- Stroke width where applicable.
- Accessibility.
- TypeScript compilation.
- Package exports.

## Security Rules

- Never commit secrets.
- Never commit access tokens.
- Never execute untrusted SVG scripts.
- Reject external SVG resource references.
- Do not publish assets without verified rights.

## Git Rules

- Do not push directly to main after initialization.
- Use feature branches.
- Use descriptive commit messages.
- Use Pull Requests.
- Link Pull Requests to GitHub Issues.
- Do not perform destructive Git operations
  without explicit approval.

## Working Process

Before making changes:

1. Inspect the existing repository.
2. Read relevant documentation.
3. Understand the requested scope.
4. Identify affected files.
5. Avoid unrelated changes.

After making changes:

1. Run relevant validation.
2. Run relevant tests.
3. Review git diff.
4. Report changed files.
5. Report test results.
6. Report unresolved issues.

Never claim that tests passed unless they were
actually executed successfully.

## Restrictions

Do not introduce architectural changes,
new dependencies, licensing decisions or package
publication without explicit approval.

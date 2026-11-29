# Contributing to ReadySet.AI Icons

## Development Workflow

1. Create or select a GitHub Issue.
2. Create a feature branch.
3. Implement the requested changes.
4. Run validation and tests.
5. Create a Pull Request.
6. Request review.
7. Merge after approval.

Direct pushes to main are not allowed after
repository initialization.

## Branch Naming

- feat/description
- fix/description
- docs/description
- chore/description
- test/description
- refactor/description

## Commit Messages

Use Conventional Commits.

Examples:

- feat: add users icon category
- fix: preserve original SVG viewBox
- docs: update installation guide
- chore: configure workspace
- test: add icon rendering tests

## Adding New Icons

1. Export original SVG files from Figma.
2. Verify usage and redistribution rights.
3. Add files to the appropriate category
   under assets/svg/.
4. Validate SVG assets.
5. Run the icon generation script.
6. Review generated components.
7. Run tests.
8. Update documentation if necessary.

Do not manually edit generated components.

## Code Quality

- Use TypeScript.
- Keep components reusable.
- Preserve original SVG geometry.
- Follow AGENTS.md.
- Avoid unnecessary dependencies.
- Keep changes focused.

## Pull Requests

Each Pull Request should include:

- Linked GitHub Issue.
- Description of changes.
- Testing results.
- Screenshots when applicable.
- Known limitations.

## Security and Licensing

Never commit secrets or access tokens.

Do not distribute third-party icon assets without
verified usage and redistribution rights.

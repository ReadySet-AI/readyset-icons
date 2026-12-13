# Icon Explorer

## Overview

Icon Explorer is an interactive catalog for browsing, previewing and inspecting icons from the `@readyset-ai/icons` library.

It is built with Next.js, React, TypeScript and Tailwind CSS.

## Main Features

### Icon Grid

- Displays icons in a responsive grid.
- Each icon is represented by its React component.
- Clicking an icon opens its details modal.
- Icon size and color can be customized.

### Categories

The catalog supports browsing icons by category.

- All Icons displays the complete library.
- Individual categories filter the icon grid.
- Category buttons display the number of icons.
- Selecting a category resets pagination.

The current catalog contains 19 categories.

### Search

Search filters icons by their component names.

Features:

- Case-insensitive search.
- Search works together with category filtering.
- Results update immediately as the user types.
- Clearing the search restores the category results.
- Search resets pagination.

#### Keyboard Shortcuts

| Shortcut | Action                             |
| -------- | ---------------------------------- |
| Ctrl + K | Focus search on Windows/Linux      |
| Cmd + K  | Focus search on macOS              |
| Escape   | Remove focus from the search input |

### Sorting

Icons can be sorted alphabetically:

- A–Z
- Z–A

Changing the sorting order resets pagination.

### Pagination

- 48 icons per page.
- Previous and Next navigation.
- Direct page selection.
- Pagination resets when search or category filters change.

### Appearance Controls

Users can customize the icon preview:

- Size: 16–48 px.
- Color: selectable with a color input.

These settings apply to the icon grid and selected icon preview.

### Icon Details

Clicking an icon opens a details modal.

The modal displays:

- Icon preview.
- Component name.
- Category.
- Import statement.
- JSX usage example.

Users can copy:

- Component name.
- Import statement.
- JSX example.

Copy actions use the browser Clipboard API.

## Results Information

The catalog displays:

- Total number of icons.
- Number of filtered search results.
- Current page and total pages.
- Number of icons currently displayed.

## Empty State

When no icons match the current filters, the catalog displays a message and provides an option to clear filters.

## Technical Notes

- Icon components are imported from `@readyset-ai/icons`.
- Icon metadata is loaded from the generated `icons.json` file.
- Category and icon information are combined to build the catalog.
- Generated icon components must not be edited manually.

## Future Improvements

Potential improvements:

- Favorites and recently viewed icons.
- More advanced search.
- Improved keyboard navigation.
- Better modal accessibility.
- Persistent user preferences.
- Additional preview options.

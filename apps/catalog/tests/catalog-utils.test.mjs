import assert from "node:assert/strict";
import { test } from "vitest";
import { filterIcons } from "../src/app/catalog/utils/filterIcons.ts";
import { paginate, clampPage } from "../src/app/catalog/utils/pagination.ts";
import { getIconSnippets } from "../src/app/catalog/utils/iconSnippets.ts";

const icon = (name, category) => ({ name, category, component: () => null });
const icons = [
  icon("ArrowDownIcon", "navigation"),
  icon("ArrowUpIcon", "navigation"),
  icon("HomeIcon", "general"),
  icon("UserProfileIcon", "people"),
];

test("search trims whitespace, ignores case and splits camelCase", () => {
  assert.deepEqual(filterIcons(icons, " ARROW DOWN ", "all", "asc"), [icons[0]]);
  assert.deepEqual(filterIcons(icons, "user profile", "all", "asc"), [icons[3]]);
  assert.deepEqual(filterIcons(icons, "profileIcon", "all", "asc"), []);
});

test("categories and search combine, descending sort does not mutate input", () => {
  assert.deepEqual(filterIcons(icons, "arrow", "navigation", "desc"), [
    icons[1],
    icons[0],
  ]);
  assert.deepEqual(filterIcons(icons, "arrow", "general", "asc"), []);
  assert.deepEqual(filterIcons(icons, "", "all", "asc"), icons);
  assert.deepEqual(icons.map((entry) => entry.name), [
    "ArrowDownIcon",
    "ArrowUpIcon",
    "HomeIcon",
    "UserProfileIcon",
  ]);
});

test("48 icons per page, correct visible pages, ellipses handled by UI", () => {
  const items = Array.from({ length: 500 }, (_, index) => index + 1);
  const page = paginate(items, 5, 48);

  assert.equal(page.totalPages, 11);
  assert.equal(page.paginatedItems.length, 48);
  assert.equal(page.paginatedItems[0], 193);
  assert.equal(page.paginatedItems.at(-1), 240);
  assert.deepEqual(page.visiblePages, [1, 4, 5, 6, 11]);
  assert.equal(page.resultsText, "Showing 193–240 of 500 icons");
});

test("last page and empty state", () => {
  const items = Array.from({ length: 50 }, (_, index) => index + 1);
  const last = paginate(items, 2, 48);

  assert.equal(last.totalPages, 2);
  assert.deepEqual(last.paginatedItems, [49, 50]);
  assert.equal(last.resultsText, "Showing 49–50 of 50 icons");

  const empty = paginate([], 1, 48);
  assert.equal(empty.totalPages, 0);
  assert.deepEqual(empty.paginatedItems, []);
  assert.deepEqual(empty.visiblePages, []);
  assert.equal(empty.resultsText, "No icons found");
});

test("page bounds preserve original behavior", () => {
  assert.equal(clampPage(0, 5), 1);
  assert.equal(clampPage(99, 5), 5);
  assert.equal(clampPage(3, 5), 3);
  assert.equal(clampPage(4, 0), 1);
});

test("copy snippets use exact original format", () => {
  assert.deepEqual(getIconSnippets("HomeIcon", 28, "#6366f1"), {
    name: "HomeIcon",
    import: 'import { HomeIcon } from "@readyset-ai/icons";',
    jsx: '<HomeIcon size={28} color="#6366f1" />',
  });
  assert.equal(
    getIconSnippets("HomeIcon", 48, "#ffffff").jsx,
    '<HomeIcon size={48} color="#ffffff" />',
  );
});

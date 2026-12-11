import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import * as Icons from "../packages/icons/src/index.js";

describe("@readyset-ai/icons", () => {
  const iconEntries = Object.entries(Icons).filter(([name]) =>
    name.endsWith("Icon")
  );

  it("exports generated icons", () => {
    expect(iconEntries.length).toBeGreaterThan(26);
  });

  it("renders with default props and preserves viewBox", () => {
    const { container } = render(<Icons.CircleIcon />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("viewBox")).toBeTruthy();
    expect(svg?.getAttribute("width")).toBe("24");
    expect(svg?.getAttribute("height")).toBe("24");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
  });

  it("supports custom size, color, className, and accessible title", () => {
    const { container } = render(
      <Icons.Star01Icon
        size={32}
        color="#2563eb"
        className="custom-star"
        title="Favorite star"
      />
    );
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("width")).toBe("32");
    expect(svg?.getAttribute("height")).toBe("32");
    expect(svg?.getAttribute("color")).toBe("#2563eb");
    expect(svg?.getAttribute("class")).toContain("custom-star");
    expect(svg?.getAttribute("role")).toBe("img");
    expect(svg?.getAttribute("aria-label")).toBe("Favorite star");
    expect(svg?.getAttribute("aria-hidden")).toBeNull();
  });
});

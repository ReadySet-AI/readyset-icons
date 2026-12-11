import fs from "node:fs/promises";
import path from "node:path";
import { optimize } from "svgo";
import { transform } from "@svgr/core";

const ROOT_DIR = process.cwd();
const SVG_ROOT = path.join(ROOT_DIR, "assets/svg");
const OUT_SRC = path.join(ROOT_DIR, "packages/icons/src");
const OUT_ICONS = path.join(OUT_SRC, "icons");

function toPascalCase(str) {
  return str
    .replace(/\.svg$/i, "")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function validateSvg(svgContent, filePath) {
  if (!/<svg[\s>]/i.test(svgContent)) {
    throw new Error(`Invalid SVG (missing <svg> tag): ${filePath}`);
  }
  if (!/viewBox=["'][^"']+["']/i.test(svgContent)) {
    throw new Error(`Missing viewBox attribute: ${filePath}`);
  }
  if (/<script[\s>]/i.test(svgContent) || /\son\w+\s*=/i.test(svgContent)) {
    throw new Error(`Unsafe script or event handler detected: ${filePath}`);
  }
  const withoutXmlns = svgContent.replace(/xmlns(?::\w+)?=["']http:\/\/www\.w3\.org\/[^"']+["']/gi, "");
  if (/https?:\/\//i.test(withoutXmlns)) {
    throw new Error(`External resource reference rejected: ${filePath}`);
  }
}

async function collectSvgFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectSvgFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith(".svg")) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

const svgrTemplate = (variables, { tpl }) => {
  return tpl`
import type { IconProps } from "../../types.js";

export function ${variables.componentName}({
  size = 24,
  color = "currentColor",
  strokeWidth,
  title,
  className,
  ...props
}: IconProps) {
  const ariaProps = title
    ? { role: "img" as const, "aria-label": title }
    : { "aria-hidden": true as const };

  return (
    ${variables.jsx}
  );
}
`;
};

async function main() {
  const svgFiles = await collectSvgFiles(SVG_ROOT);
  if (svgFiles.length === 0) {
    console.log("No SVG files found in assets/svg/");
    return;
  }

  await fs.rm(OUT_ICONS, { recursive: true, force: true });
  await fs.mkdir(OUT_ICONS, { recursive: true });

  const seenNames = new Map();
  const categories = new Map();

  for (const filePath of svgFiles) {
    const relPath = path.relative(SVG_ROOT, filePath);
    const parts = relPath.split(path.sep);
    const category = parts.length > 1 ? parts[0] : "general";
    const fileName = parts[parts.length - 1];
    const componentName = `${toPascalCase(fileName)}Icon`;

    if (seenNames.has(componentName)) {
      throw new Error(
        `Duplicate component name "${componentName}" found in "${relPath}" and "${seenNames.get(componentName)}"`
      );
    }
    seenNames.set(componentName, relPath);

    const rawSvg = await fs.readFile(filePath, "utf8");
    validateSvg(rawSvg, relPath);

    const optimized = optimize(rawSvg, {
      path: filePath,
      plugins: [
        {
          name: "preset-default",
          params: {
            overrides: {
              removeViewBox: false,
              cleanupIds: { minify: false },
            },
          },
        },
        {
          name: "convertColors",
          params: { currentColor: true },
        },
        "removeDimensions",
      ],
    });

    const componentCode = await transform(
      optimized.data,
      {
        typescript: true,
        plugins: ["@svgr/plugin-jsx"],
        template: svgrTemplate,
        svgProps: {
          width: "{size}",
          height: "{size}",
          color: "{color}",
          className: "{className}",
          ...(rawSvg.includes("stroke-width") || rawSvg.includes("strokeWidth")
            ? { strokeWidth: "{strokeWidth}" }
            : {}),
          "{...ariaProps}": null,
        },
      },
      { componentName }
    );

    const outCategoryDir = path.join(OUT_ICONS, category);
    await fs.mkdir(outCategoryDir, { recursive: true });
    await fs.writeFile(
      path.join(outCategoryDir, `${componentName}.tsx`),
      componentCode,
      "utf8"
    );

    if (!categories.has(category)) {
      categories.set(category, []);
    }
    categories.get(category).push(componentName);
  }

  const rootExports = ['export type { IconProps } from "./types.js";'];

  for (const [category, components] of [...categories.entries()].sort()) {
    const categoryIndex = components
      .map((name) => `export { ${name} } from "./${name}.js";`)
      .join("\n");
    await fs.writeFile(
      path.join(OUT_ICONS, category, "index.ts"),
      `${categoryIndex}\n`,
      "utf8"
    );
    rootExports.push(`export * from "./icons/${category}/index.js";`);
  }

  await fs.writeFile(
    path.join(OUT_SRC, "index.ts"),
    `${rootExports.join("\n")}\n`,
    "utf8"
  );

  console.log(`Generated ${seenNames.size} icon components successfully.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

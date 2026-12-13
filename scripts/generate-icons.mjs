import fs from "node:fs/promises";
import path from "node:path";
import { optimize } from "svgo";
import { transform } from "@svgr/core";

const ROOT_DIR = process.cwd();

const SVG_ROOT = path.join(ROOT_DIR, "assets/svg");
const OUT_SRC = path.join(ROOT_DIR, "packages/icons/src");
const OUT_ICONS = path.join(OUT_SRC, "icons");

const CATALOG_GENERATED_DIR = path.join(ROOT_DIR, "apps/catalog/src/generated");
const CATALOG_METADATA = path.join(CATALOG_GENERATED_DIR, "icons.json");

const STAGING_ROOT = path.join(OUT_SRC, ".icons-staging");
const STAGING_ICONS = path.join(STAGING_ROOT, "icons");
const STAGING_METADATA = path.join(STAGING_ROOT, "icons.json");
const BACKUP_ICONS = path.join(OUT_SRC, ".icons-backup");

function toPascalCase(str) {
  return str
    .replace(/\.svg$/i, "")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function toCategoryLabel(category) {
  const specialLabels = {
    "alerts-and-feedback": "Alerts & Feedback",
    "finance-and-ecommerce": "Finance & Ecommerce",
    "maps-and-travel": "Maps & Travel",
    "media-and-devices": "Media & Devices",
  };

  if (specialLabels[category]) {
    return specialLabels[category];
  }

  return category
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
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

  const withoutXmlns = svgContent.replace(
    /xmlns(?::\w+)?=["']http:\/\/www\.w3\.org\/[^"']+["']/gi,
    "",
  );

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

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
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

async function generateIcon(filePath, category) {
  const rawSvg = await fs.readFile(filePath, "utf8");
  const relativePath = path.relative(SVG_ROOT, filePath);

  validateSvg(rawSvg, relativePath);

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

  const fileName = path.basename(filePath);
  const componentName = `${toPascalCase(fileName)}Icon`;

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
    { componentName },
  );

  return {
    category,
    componentName,
    componentCode,
    fileName,
  };
}

async function main() {
  const svgFiles = await collectSvgFiles(SVG_ROOT);

  if (svgFiles.length === 0) {
    console.log("No SVG files found in assets/svg/");
    return;
  }

  const seenNames = new Map();
  const generatedIcons = [];

  // First validate and transform every SVG.
  // Existing generated files are not touched during this stage.
  for (const filePath of svgFiles) {
    const relativePath = path.relative(SVG_ROOT, filePath);
    const parts = relativePath.split(path.sep);

    const category = parts.length > 1 ? parts[0] : "general";
    const fileName = parts[parts.length - 1];
    const componentName = `${toPascalCase(fileName)}Icon`;

    if (seenNames.has(componentName)) {
      throw new Error(
        `Duplicate component name "${componentName}" found in "${relativePath}" and "${seenNames.get(componentName)}"`,
      );
    }

    seenNames.set(componentName, relativePath);

    const generated = await generateIcon(filePath, category);
    generatedIcons.push(generated);
  }

  const categoriesMap = new Map();

  for (const icon of generatedIcons) {
    if (!categoriesMap.has(icon.category)) {
      categoriesMap.set(icon.category, []);
    }

    categoriesMap.get(icon.category).push(icon);
  }

  const sortedCategories = [...categoriesMap.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  );

  const metadata = {
    categories: sortedCategories.map(([id, icons]) => ({
      id,
      label: toCategoryLabel(id),
      count: icons.length,
    })),
    icons: generatedIcons
      .map(({ category, componentName, fileName }) => ({
        name: componentName,
        category,
        fileName,
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  };

  const rootExports = ['export type { IconProps } from "./types.js";'];

  // Prepare all output in a staging directory.
  await fs.rm(STAGING_ROOT, { recursive: true, force: true });
  await fs.mkdir(STAGING_ICONS, { recursive: true });
  await fs.mkdir(CATALOG_GENERATED_DIR, { recursive: true });

  for (const [category, icons] of sortedCategories) {
    const categoryDir = path.join(STAGING_ICONS, category);

    await fs.mkdir(categoryDir, { recursive: true });

    const categoryExports = icons
      .map(
        ({ componentName }) =>
          `export { ${componentName} } from "./${componentName}.js";`,
      )
      .join("\n");

    await fs.writeFile(
      path.join(categoryDir, "index.ts"),
      `${categoryExports}\n`,
      "utf8",
    );

    for (const icon of icons) {
      await fs.writeFile(
        path.join(categoryDir, `${icon.componentName}.tsx`),
        icon.componentCode,
        "utf8",
      );
    }

    rootExports.push(`export * from "./icons/${category}/index.js";`);
  }

  await fs.writeFile(
    path.join(STAGING_ROOT, "index.ts"),
    `${rootExports.join("\n")}\n`,
    "utf8",
  );

  await fs.writeFile(
    STAGING_METADATA,
    `${JSON.stringify(metadata, null, 2)}\n`,
    "utf8",
  );

  // Replace generated output only after all SVGs were processed successfully.
  await fs.rm(BACKUP_ICONS, { recursive: true, force: true });

  const hadPreviousIcons = await pathExists(OUT_ICONS);

  if (hadPreviousIcons) {
    await fs.rename(OUT_ICONS, BACKUP_ICONS);
  }

  try {
    await fs.rename(STAGING_ICONS, OUT_ICONS);

    await fs.rename(
      path.join(STAGING_ROOT, "index.ts"),
      path.join(OUT_SRC, "index.ts"),
    );

    await fs.rename(STAGING_METADATA, CATALOG_METADATA);

    await fs.rm(BACKUP_ICONS, { recursive: true, force: true });
  } catch (error) {
    // Restore the previous icon output if replacement fails.
    await fs.rm(OUT_ICONS, { recursive: true, force: true });

    if (hadPreviousIcons && (await pathExists(BACKUP_ICONS))) {
      await fs.rename(BACKUP_ICONS, OUT_ICONS);
    }

    throw error;
  }

  await fs.rm(STAGING_ROOT, { recursive: true, force: true });

  console.log(`Generated ${generatedIcons.length} icon components.`);
  console.log(`Generated ${metadata.categories.length} categories.`);
  console.log(`Catalog metadata: ${path.relative(ROOT_DIR, CATALOG_METADATA)}`);
}

main().catch((error) => {
  console.error("Icon generation failed:");
  console.error(error.message);
  process.exit(1);
});

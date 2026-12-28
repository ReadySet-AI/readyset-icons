export function getIconSnippets(name: string, size: number, color: string) {
  return {
    name,
    import: `import { ${name} } from "@readyset-ai/icons";`,
    jsx: `<${name} size={${size}} color="${color}" />`,
  };
}

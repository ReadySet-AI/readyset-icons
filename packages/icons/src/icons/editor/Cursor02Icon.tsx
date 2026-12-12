import type { IconProps } from "../../types.js";
export function Cursor02Icon({
  size = 24,
  color = "currentColor",
  strokeWidth,
  title,
  className,
  ...props
}: IconProps) {
  const ariaProps = title ? {
    role: "img" as const,
    "aria-label": title
  } : {
    "aria-hidden": true as const
  };
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m13.372 13.828-2.597 6.677c-.24.617-.36.926-.53 1.012a.5.5 0 0 1-.466-.006c-.167-.09-.279-.402-.502-1.025L3.573 4.596c-.183-.51-.275-.764-.217-.931a.5.5 0 0 1 .309-.309c.167-.058.421.034.931.217l15.89 5.704c.623.223.934.335 1.025.503a.5.5 0 0 1 .006.466c-.086.17-.395.29-1.012.53l-6.677 2.596c-.121.047-.181.07-.232.107a.5.5 0 0 0-.117.117c-.036.05-.06.111-.107.232" /></svg>;
}
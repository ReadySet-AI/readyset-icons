import type { IconProps } from "../../types.js";
export function PaletteIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10a3 3 0 0 1-3 3h-.5c-.464 0-.697 0-.892.026a3 3 0 0 0-2.582 2.582c-.026.195-.026.428-.026.892v.5a3 3 0 0 1-3 3M8 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0m9-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-6-1a1 1 0 1 1-2 0 1 1 0 0 1 2 0" /></svg>;
}
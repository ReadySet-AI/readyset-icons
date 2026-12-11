import type { IconProps } from "../../types.js";
export function RefreshCw03Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 22s.85-.121 4.364-3.636A9 9 0 0 0 14 3.224M14 16v6h6M10 2s-.85.122-4.364 3.636A9 9 0 0 0 10 20.776M10 8V2H4" /></svg>;
}
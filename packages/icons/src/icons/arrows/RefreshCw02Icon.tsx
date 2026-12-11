import type { IconProps } from "../../types.js";
export function RefreshCw02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 14s.121.85 3.636 4.364A9 9 0 0 0 20.776 14M8 14H2v6m20-10s-.121-.85-3.636-4.364A9 9 0 0 0 3.224 10M16 10h6V4" /></svg>;
}
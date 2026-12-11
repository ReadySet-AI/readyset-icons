import type { IconProps } from "../../types.js";
export function RefreshCcw02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 10s.121-.85 3.636-4.364A9 9 0 0 1 20.776 10M8 10H2V4m20 10s-.121.85-3.636 4.364A9 9 0 0 1 3.224 14M16 14h6v6" /></svg>;
}
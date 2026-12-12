import type { IconProps } from "../../types.js";
export function Bold02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 4v16M6 4h3.5M6 4H4m2 16h3.5M6 20H4M9.5 4h6a4 4 0 0 1 0 8m-6-8v8m6 0h-6m6 0h1a4 4 0 0 1 0 8h-7m0-8v8" /></svg>;
}
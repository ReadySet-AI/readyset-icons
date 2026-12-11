import type { IconProps } from "../../types.js";
export function GitBranch02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 3v12m0 0a3 3 0 1 0 3 3m-3-3a3 3 0 0 1 3 3m9-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6m0 0a9 9 0 0 1-9 9" /></svg>;
}
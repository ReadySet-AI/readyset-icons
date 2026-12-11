import type { IconProps } from "../../types.js";
export function MarkerPin02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 9.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0m5 .5c0 5.418-6 8-8 12-2-4-8-6.582-8-12a8 8 0 1 1 16 0" /></svg>;
}
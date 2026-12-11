import type { IconProps } from "../../types.js";
export function Toggle03RightIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 18h8a6 6 0 0 0 0-12H8a6 6 0 1 0 0 12m10.5-6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0" /></svg>;
}
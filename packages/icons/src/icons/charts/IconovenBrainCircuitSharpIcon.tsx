import type { IconProps } from "../../types.js";
export function IconovenBrainCircuitSharpIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="square" strokeMiterlimit={2} strokeWidth={2} d="M11.25 8.25h3.25l2.1-2.1M11.25 12h7m-7 3.75h3.25l2.1 2.1M11.25 4.6A3.25 3.25 0 0 0 5.5 6.25a3.25 3.25 0 0 0-1.75 5 3.75 3.75 0 0 0 .75 5.5 3.75 3.75 0 0 0 4 3.75l1.653.401 1.097-1.3zM19.5 5.25a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM21.25 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM19.5 18.75a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" /></svg>;
}
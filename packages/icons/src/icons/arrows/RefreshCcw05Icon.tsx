import type { IconProps } from "../../types.js";
export function RefreshCcw05Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.546 19.767A8.5 8.5 0 0 0 19.361 7.75l-.25-.434M4.638 16.25A8.5 8.5 0 0 1 15.453 4.232M2.493 16.333l2.732.732.732-2.732m12.085-4.668.732-2.732 2.732.732" /></svg>;
}
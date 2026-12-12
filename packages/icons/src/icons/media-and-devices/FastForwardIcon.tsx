import type { IconProps } from "../../types.js";
export function FastForwardIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m15.663 6.367 4.992 4.437c.465.414.698.62.783.865a1 1 0 0 1 0 .662c-.085.245-.318.452-.783.865l-4.992 4.437c-.845.75-1.267 1.126-1.626 1.14a1 1 0 0 1-.809-.364C13 18.132 13 17.567 13 16.437V7.563c0-1.13 0-1.695.228-1.972a1 1 0 0 1 .81-.363c.358.013.78.389 1.625 1.14m-11 0 4.992 4.437c.465.414.698.62.783.865a1 1 0 0 1 0 .662c-.085.245-.318.452-.783.865l-4.992 4.437c-.845.75-1.267 1.126-1.626 1.14a1 1 0 0 1-.809-.364C2 18.132 2 17.567 2 16.437V7.563c0-1.13 0-1.695.228-1.972a1 1 0 0 1 .81-.363c.358.013.78.389 1.625 1.14" /></svg>;
}
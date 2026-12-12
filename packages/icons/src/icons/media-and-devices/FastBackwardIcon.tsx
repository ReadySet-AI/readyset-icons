import type { IconProps } from "../../types.js";
export function FastBackwardIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19.337 6.367-4.992 4.437c-.465.413-.698.62-.784.864a1 1 0 0 0 0 .663c.086.244.319.451.784.865l4.992 4.437c.844.75 1.267 1.126 1.625 1.14a1 1 0 0 0 .81-.364c.228-.277.228-.842.228-1.972V7.563c0-1.13 0-1.695-.229-1.972a1 1 0 0 0-.809-.364c-.358.014-.78.39-1.625 1.14m-11 0-4.992 4.437c-.465.413-.698.62-.784.864a1 1 0 0 0 0 .663c.086.244.319.451.784.865l4.992 4.437c.844.75 1.267 1.126 1.625 1.14a1 1 0 0 0 .81-.364c.228-.277.228-.842.228-1.972V7.563c0-1.13 0-1.695-.229-1.972a1 1 0 0 0-.809-.364c-.358.014-.78.39-1.625 1.14" /></svg>;
}
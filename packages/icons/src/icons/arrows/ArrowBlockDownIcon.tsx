import type { IconProps } from "../../types.js";
export function ArrowBlockDownIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 14V3.8c0-.28 0-.42-.055-.527a.5.5 0 0 0-.218-.219C14.62 3 14.48 3 14.2 3H9.8c-.28 0-.42 0-.527.054a.5.5 0 0 0-.218.219C9 3.38 9 3.52 9 3.8V14H5l7 7 7-7z" /></svg>;
}
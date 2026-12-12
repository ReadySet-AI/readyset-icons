import type { IconProps } from "../../types.js";
export function PlayIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m7.488 20.342 10.515-7.01c.668-.446 1.002-.668 1.118-.949a1 1 0 0 0 0-.766c-.116-.28-.45-.503-1.118-.948L7.488 3.659c-.809-.54-1.213-.809-1.548-.789a1 1 0 0 0-.738.395C5 3.533 5 4.018 5 4.99v14.02c0 .971 0 1.457.202 1.725a1 1 0 0 0 .738.395c.335.02.74-.25 1.548-.788" /></svg>;
}
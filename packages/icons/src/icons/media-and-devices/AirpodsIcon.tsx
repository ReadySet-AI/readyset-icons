import type { IconProps } from "../../types.js";
export function AirpodsIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6.125 11.75a4.125 4.125 0 1 1 4.125-4.125v11.25a1.625 1.625 0 1 1-3.25 0v-6.336c0-.249 0-.373-.027-.452a.45.45 0 0 0-.31-.31c-.08-.027-.232-.027-.538-.027m11.75 0a4.125 4.125 0 1 0-4.125-4.125v11.25a1.625 1.625 0 1 0 3.25 0v-6.336c0-.249 0-.373.027-.452a.45.45 0 0 1 .31-.31c.08-.027.232-.027.538-.027" /></svg>;
}
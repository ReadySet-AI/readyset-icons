import type { IconProps } from "../../types.js";
export function User02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.216 18.906C6.01 16.531 8.83 15 12 15s5.99 1.53 7.784 3.906c.386.511.58.767.573 1.112a1.12 1.12 0 0 1-.383.769c-.271.213-.648.213-1.401.213H5.427c-.753 0-1.13 0-1.402-.213a1.12 1.12 0 0 1-.382-.769c-.007-.345.187-.6.573-1.112M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0" /></svg>;
}
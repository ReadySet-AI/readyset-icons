import type { IconProps } from "../../types.js";
export function CurrencyEthereumIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12 2 8 9-8 2-8-2zm-8 9 8-2m8 2-8-2m0-7v7m-6.5 6 6.5 7 6.5-7-6.5 1.5z" /></svg>;
}
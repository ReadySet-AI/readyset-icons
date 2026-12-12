import type { IconProps } from "../../types.js";
export function Snowflake02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0-4V2m0 6L7 3m5 5 5-5m-5 9v4m0-4h4m-4 0H8m4 4v6m0-6-5 5m5-5 5 5m-1-9h6m-6 0 5-5m-5 5 5 5M8 12H2m6 0L3 7m5 5-5 5" /></svg>;
}
import type { IconProps } from "../../types.js";
export function SkipBackIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19V5m11.4 1.08-5.838 4.67c-.534.428-.801.641-.898.9a1 1 0 0 0 0 .7c.097.259.364.472.898.9l5.839 4.67c.832.666 1.248.999 1.598 1a1 1 0 0 0 .783-.377c.218-.273.218-.806.218-1.872V7.329c0-1.066 0-1.599-.218-1.872a1 1 0 0 0-.783-.376c-.35 0-.766.333-1.598.999" /></svg>;
}
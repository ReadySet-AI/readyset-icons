import type { IconProps } from "../../types.js";
export function Hourglass02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.837 2h12.326c.462 0 .837.375.837.837a10.05 10.05 0 0 1-2.943 7.106l-1.22 1.22c-.12.12-.181.181-.224.24a1 1 0 0 0 0 1.195c.043.058.103.118.224.24l1.22 1.219A10.05 10.05 0 0 1 19 21.163a.837.837 0 0 1-.837.837H5.837A.837.837 0 0 1 5 21.163a10.05 10.05 0 0 1 2.943-7.106l1.22-1.22c.12-.12.181-.181.224-.24a1 1 0 0 0 0-1.195 3 3 0 0 0-.224-.24l-1.22-1.219A10.05 10.05 0 0 1 5 2.837C5 2.375 5.375 2 5.837 2" /></svg>;
}
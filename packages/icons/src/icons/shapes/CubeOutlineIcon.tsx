import type { IconProps } from "../../types.js";
export function CubeOutlineIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m9.75 20.75 1.473.819c.284.157.425.236.576.267q.099.02.201.02m-6.75-3.605-1.427-.793c-.3-.167-.45-.25-.558-.368a1 1 0 0 1-.215-.364C3 16.573 3 16.402 3 16.059v-1.558m0-5V7.942c0-.343 0-.514.05-.667a1 1 0 0 1 .09-.197m2.11-1.327-1.427.792h0c-.3.167-.45.25-.558.368a1 1 0 0 0-.125.167m6.61-3.827 1.473-.819c.284-.157.425-.236.576-.267a1 1 0 0 1 .402 0c.15.03.292.11.576.267l1.473.819m4.5 2.5 1.427.792c.3.167.45.25.558.368q.072.078.125.167m.14 7.423v1.558c0 .343 0 .514-.05.667a1 1 0 0 1-.215.364c-.109.118-.258.201-.558.368l-1.427.793M21 9.5V7.942c0-.343 0-.514-.05-.667a1 1 0 0 0-.09-.197m-6.61 13.673-1.473.818c-.284.157-.425.236-.575.267a1 1 0 0 1-.202.02m0 0v-2.355m0 2.356V22M3.14 7.078 3 7.001m.14.077 2.11 1.173m15.61-1.173-2.11 1.173m2.11-1.173.14-.077M9.75 10.75 12 12m0 0 2.25-1.25M12 12v2.5" /></svg>;
}
import type { IconProps } from "../../types.js";
export function Hexagon02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.058 3H7.941c-.343 0-.514 0-.667.05a1 1 0 0 0-.364.215c-.118.109-.201.258-.368.558l-4.11 7.4c-.158.284-.237.425-.268.575a1 1 0 0 0 0 .403c.03.15.11.292.267.576l4.111 7.4c.167.3.25.45.368.558a1 1 0 0 0 .364.215c.153.05.324.05.667.05h8.117c.343 0 .514 0 .667-.05a1 1 0 0 0 .364-.215c.118-.109.201-.258.368-.558l4.11-7.4c.159-.284.237-.425.268-.575a1 1 0 0 0 0-.403c-.03-.15-.11-.292-.267-.576l-4.111-7.4c-.167-.3-.25-.45-.368-.558a1 1 0 0 0-.364-.215C16.572 3 16.4 3 16.058 3" /></svg>;
}
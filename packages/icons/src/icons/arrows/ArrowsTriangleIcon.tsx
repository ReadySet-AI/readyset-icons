import type { IconProps } from "../../types.js";
export function ArrowsTriangleIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 19h4.294c1.865 0 2.798 0 3.328-.39a2 2 0 0 0 .804-1.435c.058-.656-.429-1.452-1.401-3.043l-.997-1.631M6.13 10.606l-2.155 3.526c-.972 1.591-1.459 2.387-1.401 3.043a2 2 0 0 0 .804 1.435c.53.39 1.463.39 3.328.39H8.5m8.389-10L14.73 5.47C13.827 3.99 13.375 3.253 12.795 3a2 2 0 0 0-1.59 0c-.581.252-1.033.99-1.935 2.468L8.25 7.137M18 5.001l-1.098 4.098L12.804 8M2 11.599 6.098 10.5l1.098 4.098M15.5 22l-3-3 3-3" /></svg>;
}
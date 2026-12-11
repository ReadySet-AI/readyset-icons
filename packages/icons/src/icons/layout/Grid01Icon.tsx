import type { IconProps } from "../../types.js";
export function Grid01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.6 3h3.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C10 3.76 10 4.04 10 4.6v3.8c0 .56 0 .84-.109 1.054a1 1 0 0 1-.437.437C9.24 10 8.96 10 8.4 10H4.6c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C3 9.24 3 8.96 3 8.4V4.6c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C3.76 3 4.04 3 4.6 3m11 0h3.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C21 3.76 21 4.04 21 4.6v3.8c0 .56 0 .84-.109 1.054a1 1 0 0 1-.437.437C20.24 10 19.96 10 19.4 10h-3.8c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C14 9.24 14 8.96 14 8.4V4.6c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C14.76 3 15.04 3 15.6 3m0 11h3.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C21 14.76 21 15.04 21 15.6v3.8c0 .56 0 .84-.109 1.054a1 1 0 0 1-.437.437C20.24 21 19.96 21 19.4 21h-3.8c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C14 20.24 14 19.96 14 19.4v-3.8c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C14.76 14 15.04 14 15.6 14m-11 0h3.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C10 14.76 10 15.04 10 15.6v3.8c0 .56 0 .84-.109 1.054a1 1 0 0 1-.437.437C9.24 21 8.96 21 8.4 21H4.6c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C3 20.24 3 19.96 3 19.4v-3.8c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C3.76 14 4.04 14 4.6 14" /></svg>;
}
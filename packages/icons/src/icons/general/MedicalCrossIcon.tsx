import type { IconProps } from "../../types.js";
export function MedicalCrossIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.6 9h2.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C21 9.76 21 10.04 21 10.6v2.8c0 .56 0 .84-.109 1.054a1 1 0 0 1-.437.437C20.24 15 19.96 15 19.4 15h-2.8c-.56 0-.84 0-1.054.109a1 1 0 0 0-.437.437C15 15.76 15 16.04 15 16.6v2.8c0 .56 0 .84-.109 1.054a1 1 0 0 1-.437.437C14.24 21 13.96 21 13.4 21h-2.8c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C9 20.24 9 19.96 9 19.4v-2.8c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C8.24 15 7.96 15 7.4 15H4.6c-.56 0-.84 0-1.054-.109a1 1 0 0 1-.437-.437C3 14.24 3 13.96 3 13.4v-2.8c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C3.76 9 4.04 9 4.6 9h2.8c.56 0 .84 0 1.054-.109a1 1 0 0 0 .437-.437C9 8.24 9 7.96 9 7.4V4.6c0-.56 0-.84.109-1.054a1 1 0 0 1 .437-.437C9.76 3 10.04 3 10.6 3h2.8c.56 0 .84 0 1.054.109a1 1 0 0 1 .437.437C15 3.76 15 4.04 15 4.6v2.8c0 .56 0 .84.109 1.054a1 1 0 0 0 .437.437C15.76 9 16.04 9 16.6 9" /></svg>;
}
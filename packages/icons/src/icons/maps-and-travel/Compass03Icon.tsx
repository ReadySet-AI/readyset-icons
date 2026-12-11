import type { IconProps } from "../../types.js";
export function Compass03Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10M9.754 10.26l-1.488 4.462c-.163.489-.244.733-.186.895a.5.5 0 0 0 .303.303c.162.058.406-.023.895-.186l4.463-1.488c.139-.046.208-.07.266-.109a.5.5 0 0 0 .13-.13c.04-.058.063-.127.11-.266l1.487-4.463c.163-.489.244-.733.186-.895a.5.5 0 0 0-.303-.303c-.162-.058-.406.023-.895.186L10.26 9.754c-.14.046-.21.07-.267.109a.5.5 0 0 0-.13.13c-.04.058-.063.127-.11.266" /></svg>;
}
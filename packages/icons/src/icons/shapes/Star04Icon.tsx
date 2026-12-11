import type { IconProps } from "../../types.js";
export function Star04Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2 9.988 7.231c-.282.733-.423 1.1-.642 1.408a3 3 0 0 1-.707.707c-.308.219-.675.36-1.408.642L2 12l5.231 2.012c.733.282 1.1.423 1.408.642q.413.294.707.707c.219.308.36.675.642 1.408L12 22l2.012-5.231c.282-.733.423-1.1.642-1.408q.294-.413.707-.707c.308-.219.675-.36 1.408-.642L22 12l-5.231-2.012c-.733-.282-1.1-.423-1.408-.642a3 3 0 0 1-.707-.707c-.219-.308-.36-.675-.642-1.408z" /></svg>;
}
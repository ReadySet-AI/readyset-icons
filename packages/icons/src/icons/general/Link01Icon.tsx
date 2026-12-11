import type { IconProps } from "../../types.js";
export function Link01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12.708 18.364-1.415 1.415a5 5 0 1 1-7.07-7.071l1.413-1.415m12.728 1.415 1.415-1.415a5 5 0 0 0-7.071-7.07l-1.415 1.413M8.5 15.5l7-7" /></svg>;
}
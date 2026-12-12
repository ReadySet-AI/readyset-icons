import type { IconProps } from "../../types.js";
export function Moon01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.694 16.769c1.535 0 2.993-.33 4.306-.925A10.46 10.46 0 0 1 12.462 22C6.684 22 2 17.316 2 11.538 2 7.295 4.526 3.642 8.156 2a10.4 10.4 0 0 0-.925 4.307c0 5.778 4.684 10.462 10.463 10.462" /></svg>;
}
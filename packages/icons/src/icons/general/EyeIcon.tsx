import type { IconProps } from "../../types.js";
export function EyeIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5c-5.105 0-8.454 4.505-9.58 6.287-.136.215-.204.323-.242.49a1.2 1.2 0 0 0 0 .446c.038.167.106.274.242.49C3.546 14.495 6.895 19 12 19s8.455-4.505 9.58-6.287c.137-.215.205-.323.243-.49a1.2 1.2 0 0 0 0-.446c-.038-.167-.106-.274-.242-.49C20.455 9.505 17.105 5 12 5m3 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0" /></svg>;
}
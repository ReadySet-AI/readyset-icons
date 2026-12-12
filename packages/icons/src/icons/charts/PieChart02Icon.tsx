import type { IconProps } from "../../types.js";
export function PieChart02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.652 18.444a8 8 0 0 0 1.308-3.646c.025-.25.038-.376-.012-.494a.53.53 0 0 0-.22-.243C17.615 14 17.477 14 17.2 14h-6.4c-.28 0-.42 0-.527-.055a.5.5 0 0 1-.218-.218C10 13.62 10 13.48 10 13.2V6.8c0-.277 0-.416-.062-.528a.53.53 0 0 0-.243-.22c-.118-.05-.243-.038-.494-.012a8 8 0 1 0 7.45 12.404m3.005-14.101a8 8 0 0 0-4.858-2.303c-.251-.026-.377-.038-.494.012a.53.53 0 0 0-.243.22C14 2.384 14 2.522 14 2.8v6.4c0 .28 0 .42.055.527a.5.5 0 0 0 .218.218c.107.055.247.055.527.055h6.4c.277 0 .416 0 .528-.062a.53.53 0 0 0 .22-.243c.05-.118.037-.243.012-.494a8 8 0 0 0-2.303-4.858" /></svg>;
}
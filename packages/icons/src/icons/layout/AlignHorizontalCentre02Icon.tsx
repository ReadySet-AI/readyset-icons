import type { IconProps } from "../../types.js";
export function AlignHorizontalCentre02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 7c0-.932 0-1.398.152-1.765a2 2 0 0 1 1.083-1.083C6.602 4 7.068 4 8 4h8c.932 0 1.398 0 1.765.152a2 2 0 0 1 1.083 1.083C19 5.602 19 6.068 19 7s0 1.398-.152 1.765a2 2 0 0 1-1.083 1.083C17.398 10 16.932 10 16 10H8c-.932 0-1.398 0-1.765-.152a2 2 0 0 1-1.083-1.083C5 8.398 5 7.932 5 7M3 17c0-.932 0-1.398.152-1.765a2 2 0 0 1 1.083-1.083C4.602 14 5.068 14 6 14h12c.932 0 1.398 0 1.765.152a2 2 0 0 1 1.083 1.083C21 15.602 21 16.068 21 17s0 1.398-.152 1.765a2 2 0 0 1-1.083 1.083C19.398 20 18.932 20 18 20H6c-.932 0-1.398 0-1.765-.152a2 2 0 0 1-1.083-1.083C3 18.398 3 17.932 3 17" /></svg>;
}
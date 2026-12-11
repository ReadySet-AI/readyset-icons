import type { IconProps } from "../../types.js";
export function AlignBottom02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6v12c0 .932 0 1.398-.152 1.765a2 2 0 0 1-1.083 1.083C8.398 21 7.932 21 7 21s-1.398 0-1.765-.152a2 2 0 0 1-1.083-1.083C4 19.398 4 18.932 4 18V6c0-.932 0-1.398.152-1.765a2 2 0 0 1 1.083-1.083C5.602 3 6.068 3 7 3s1.398 0 1.765.152a2 2 0 0 1 1.083 1.083C10 4.602 10 5.068 10 6m10 4v8c0 .932 0 1.398-.152 1.765a2 2 0 0 1-1.083 1.083C18.398 21 17.932 21 17 21s-1.398 0-1.765-.152a2 2 0 0 1-1.083-1.083C14 19.398 14 18.932 14 18v-8c0-.932 0-1.398.152-1.765a2 2 0 0 1 1.083-1.083C15.602 7 16.068 7 17 7s1.398 0 1.765.152a2 2 0 0 1 1.083 1.083C20 8.602 20 9.068 20 10" /></svg>;
}
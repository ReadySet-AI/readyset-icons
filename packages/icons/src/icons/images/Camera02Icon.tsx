import type { IconProps } from "../../types.js";
export function Camera02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.419 2H8.58c-.133 0-.2 0-.26.004a2 2 0 0 0-1.735 1.25c-.023.056-.044.12-.086.246l-.09.268A1.8 1.8 0 0 1 4.703 5 2.7 2.7 0 0 0 2 7.702V16.2c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 21 5.12 21 6.8 21h10.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C22 18.72 22 17.88 22 16.2V7.702A2.7 2.7 0 0 0 19.298 5a1.8 1.8 0 0 1-1.708-1.232L17.5 3.5c-.042-.127-.063-.19-.086-.246a2 2 0 0 0-1.735-1.25C15.62 2 15.552 2 15.42 2M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0" /></svg>;
}
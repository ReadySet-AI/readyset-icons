import type { IconProps } from "../../types.js";
export function Cursor03Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12.5 15.5-2.141 2.854c-.28.375-.421.562-.58.609a.5.5 0 0 1-.407-.055c-.14-.088-.226-.305-.397-.74L3.674 4.712c-.213-.54-.32-.81-.262-.983a.5.5 0 0 1 .316-.317c.173-.057.443.05.984.262l13.455 5.301c.435.172.653.257.74.397a.5.5 0 0 1 .055.408c-.047.158-.234.299-.608.58L15.5 12.5l4.742 3.45c.261.189.392.284.446.405a.5.5 0 0 1 .027.337c-.035.128-.15.242-.377.47l-3.176 3.176c-.228.228-.342.342-.47.377a.5.5 0 0 1-.338-.026c-.12-.055-.215-.185-.405-.446z" /></svg>;
}
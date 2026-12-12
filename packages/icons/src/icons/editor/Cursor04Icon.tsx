import type { IconProps } from "../../types.js";
export function Cursor04Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12 16-3.047 3.047c-.314.314-.47.471-.629.497a.5.5 0 0 1-.39-.1c-.126-.098-.189-.31-.314-.737l-4.206-14.3c-.135-.458-.202-.687-.144-.843a.5.5 0 0 1 .294-.294c.156-.058.385.01.843.144l14.3 4.206c.426.125.64.188.738.314a.5.5 0 0 1 .1.39c-.027.158-.184.315-.498.63L16 12l4.435 4.435c.198.198.297.297.334.41a.5.5 0 0 1 0 .31c-.037.114-.136.213-.334.41l-2.87 2.87c-.197.198-.296.297-.41.334a.5.5 0 0 1-.31 0c-.113-.037-.212-.136-.41-.334z" /></svg>;
}
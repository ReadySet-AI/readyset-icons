import type { IconProps } from "../../types.js";
export function NavigationPointer02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12.318 18.405 6.637 2.92c.585.257.877.386 1.057.33a.5.5 0 0 0 .326-.327c.057-.18-.071-.472-.328-1.057L12.729 3.67c-.232-.528-.348-.792-.51-.873a.5.5 0 0 0-.446 0c-.162.08-.278.345-.51.873L3.982 20.27c-.257.585-.385.878-.328 1.057a.5.5 0 0 0 .326.326c.18.057.472-.072 1.057-.33l6.637-2.92c.119-.052.178-.078.24-.088q.082-.015.165 0c.061.01.12.036.24.088" /></svg>;
}
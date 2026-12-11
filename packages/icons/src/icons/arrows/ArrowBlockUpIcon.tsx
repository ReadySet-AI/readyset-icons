import type { IconProps } from "../../types.js";
export function ArrowBlockUpIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10v10.2c0 .28 0 .42.055.527a.5.5 0 0 0 .218.218C9.38 21 9.52 21 9.8 21h4.4c.28 0 .42 0 .527-.055a.5.5 0 0 0 .218-.218C15 20.62 15 20.48 15 20.2V10h4l-7-7-7 7z" /></svg>;
}
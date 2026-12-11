import type { IconProps } from "../../types.js";
export function Bell04Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.39 18.014a3 3 0 0 1-5.795 1.553M10.891 5.74a2.5 2.5 0 1 0-3.47.93m8.815 2.775c-.357-1.332-1.31-2.446-2.65-3.097s-2.955-.785-4.492-.373S6.225 7.31 5.39 8.545c-.834 1.232-1.102 2.674-.745 4.006.59 2.204.476 3.962.103 5.298-.425 1.523-.638 2.285-.58 2.437.065.175.113.223.287.29.152.06.792-.112 2.071-.454l11.866-3.18c1.28-.343 1.919-.514 2.021-.641.117-.146.134-.211.104-.395-.027-.162-.591-.715-1.721-1.821-.991-.97-1.97-2.436-2.56-4.64" /></svg>;
}
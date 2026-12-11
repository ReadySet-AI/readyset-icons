import type { IconProps } from "../../types.js";
export function BellRinging04Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.646 18.014a3 3 0 1 1-5.796 1.553m-7.793-7.954a4.01 4.01 0 0 1 1.052-3.926m9.037-1.947a2.5 2.5 0 1 0-3.47.93m11.643.05a4.01 4.01 0 0 0-2.874-2.874m.046 5.599c-.357-1.332-1.31-2.446-2.65-3.097s-2.955-.785-4.492-.373-2.87 1.336-3.704 2.57c-.834 1.232-1.102 2.674-.745 4.006.59 2.204.475 3.962.102 5.298-.425 1.523-.637 2.285-.58 2.437.066.175.113.223.288.29.152.06.792-.112 2.071-.454l11.865-3.18c1.28-.343 1.92-.514 2.022-.641.117-.146.134-.211.104-.395-.027-.162-.592-.715-1.721-1.821-.991-.97-1.97-2.436-2.56-4.64" /></svg>;
}
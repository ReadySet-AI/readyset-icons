import type { IconProps } from "../../types.js";
export function Lightning02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.25 2 12 8h7.117c.592 0 .889 0 1.028.118a.5.5 0 0 1 .177.415c-.012.182-.218.396-.63.822L7.5 22l3-10H4.293c-.429 0-.643 0-.772-.09a.5.5 0 0 1-.208-.337c-.023-.156.073-.347.264-.73l4.2-8.4c.08-.161.12-.242.18-.3a.5.5 0 0 1 .188-.116C8.225 2 8.314 2 8.494 2z" /></svg>;
}
import type { IconProps } from "../../types.js";
export function Tool01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.47 2.53 15.632 5.37c-.396.396-.594.594-.669.822a1 1 0 0 0 0 .618c.075.228.273.426.669.822l.737.738c.396.396.594.594.822.668a1 1 0 0 0 .618 0c.229-.074.427-.272.823-.668L21.47 5.53a6 6 0 0 1-6.895 8.3c-.489-.12-.734-.179-.888-.168a.85.85 0 0 0-.392.11c-.137.07-.274.207-.547.48L6.5 20.5a2.121 2.121 0 0 1-3-3l6.248-6.248c.273-.273.41-.41.48-.547a.85.85 0 0 0 .11-.392c.011-.154-.048-.399-.167-.888a6 6 0 0 1 8.3-6.895" /></svg>;
}
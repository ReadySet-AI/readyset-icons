import type { IconProps } from "../../types.js";
export function SimcardIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 9.988V17.2c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C17.72 22 16.88 22 15.2 22H8.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C4 19.72 4 18.88 4 17.2V6.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C6.28 2 7.12 2 8.8 2h3.212c.733 0 1.1 0 1.446.083.306.073.598.195.867.36.303.185.562.444 1.08.963l3.19 3.188c.518.519.777.778.963 1.081a3 3 0 0 1 .36.867c.082.346.082.712.082 1.446M8.8 18h6.4c.28 0 .42 0 .527-.055a.5.5 0 0 0 .218-.218C16 17.62 16 17.48 16 17.2v-3.4c0-.28 0-.42-.055-.527a.5.5 0 0 0-.218-.218C15.62 13 15.48 13 15.2 13H8.8c-.28 0-.42 0-.527.055a.5.5 0 0 0-.218.218C8 13.38 8 13.52 8 13.8v3.4c0 .28 0 .42.055.527a.5.5 0 0 0 .218.218C8.38 18 8.52 18 8.8 18" /></svg>;
}
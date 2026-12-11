import type { IconProps } from "../../types.js";
export function PuzzlePiece01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.5 6V4.5a2.5 2.5 0 0 0-5 0V6h-1c-1.398 0-2.097 0-2.648.228a3 3 0 0 0-1.624 1.624C2 8.403 2 9.102 2 10.5h1.5a2.5 2.5 0 0 1 0 5H2v1.7c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 22 5.12 22 6.8 22H8v-1.75a2.25 2.25 0 0 1 4.5 0V22h.7c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C18 19.72 18 18.88 18 17.2v-1.7h1.5a2.5 2.5 0 0 0 0-5H18c0-1.398 0-2.097-.228-2.648a3 3 0 0 0-1.624-1.624C15.597 6 14.898 6 13.5 6z" /></svg>;
}
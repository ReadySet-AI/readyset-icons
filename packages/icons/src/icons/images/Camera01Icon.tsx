import type { IconProps } from "../../types.js";
export function Camera01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.419 2H9.58c-.133 0-.2 0-.26.004a2 2 0 0 0-1.735 1.25c-.023.056-.044.12-.086.246-.042.127-.063.19-.086.246a2 2 0 0 1-1.735 1.25C5.62 5 5.548 5 5.406 5c-.37 0-.554 0-.702.015a3 3 0 0 0-2.69 2.69C2 7.851 2 8.026 2 8.376V16.2c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 21 5.12 21 6.8 21h10.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C22 18.72 22 17.88 22 16.2V8.377c0-.35 0-.525-.015-.673a3 3 0 0 0-2.69-2.69C19.149 5 18.965 5 18.596 5c-.143 0-.214 0-.274-.004a2 2 0 0 1-1.735-1.25c-.023-.056-.044-.12-.086-.246-.042-.127-.063-.19-.086-.246a2 2 0 0 0-1.735-1.25C14.62 2 14.552 2 14.42 2M16 12.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0" /></svg>;
}
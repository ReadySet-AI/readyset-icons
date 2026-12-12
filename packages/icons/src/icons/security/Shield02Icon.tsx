import type { IconProps } from "../../types.js";
export function Shield02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12c0 4.909-5.354 8.479-7.302 9.615-.221.13-.332.194-.488.227a1.1 1.1 0 0 1-.42 0c-.156-.033-.267-.098-.488-.227C9.354 20.479 4 16.909 4 12V8.2c0-1.074 0-1.61.166-1.992.168-.387.335-.593.68-.837.34-.24 1.005-.378 2.336-.655 1.467-.305 2.594-.856 3.624-1.653.494-.382.74-.573.934-.625a.84.84 0 0 1 .52 0c.194.052.44.243.934.625 1.03.797 2.157 1.348 3.624 1.653 1.33.277 1.996.415 2.336.655.345.244.512.45.68.837C20 6.59 20 7.126 20 8.2z" /></svg>;
}
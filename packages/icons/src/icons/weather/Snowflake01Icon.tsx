import type { IconProps } from "../../types.js";
export function Snowflake01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.062 8.5 12 12m6.062-3.5 1.098-4.098M18.062 8.5l4.098 1.098M12 12l6.062 3.5M12 12l-6.062 3.5M12 12v7m-6.062-3.5L1.84 14.402M5.938 15.5 4.84 19.598M18.062 15.5l4.098-1.098M18.062 15.5l1.098 4.098M12 12 5.938 8.5M12 12V5M5.938 8.5 4.84 4.402M5.938 8.5 1.84 9.598M12 5 9 2m3 3 3-3m-3 17-3 3m3-3 3 3" /></svg>;
}
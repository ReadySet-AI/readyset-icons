import type { IconProps } from "../../types.js";
export function Share06Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 9.035V4.74c0-.553 0-.83.112-.968a.5.5 0 0 1 .4-.184c.178.004.388.185.809.545l8.47 7.26c.244.21.366.314.411.439a.5.5 0 0 1 0 .338c-.045.124-.167.229-.41.438l-8.471 7.26c-.42.361-.63.541-.809.546a.5.5 0 0 1-.4-.184C11 20.092 11 19.815 11 19.26v-4.19a11.4 11.4 0 0 0-8 4.093v-.612a9.666 9.666 0 0 1 8-9.517" /></svg>;
}
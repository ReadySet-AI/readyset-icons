import type { IconProps } from "../../types.js";
export function FilterFunnel01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m2.552 6.479 6.396 5.542c.203.176.305.265.378.371q.097.144.141.31c.033.125.033.26.033.529v6.587c0 .396 0 .594.083.72a.5.5 0 0 0 .315.213c.148.03.332-.043.7-.19l3.4-1.36c.18-.073.272-.109.338-.17a.5.5 0 0 0 .133-.195c.031-.084.031-.182.031-.378v-5.227c0-.27 0-.404.033-.529q.044-.166.142-.31c.072-.106.174-.194.377-.37l6.396-5.543c.203-.177.305-.265.378-.371q.097-.144.141-.31c.033-.125.033-.26.033-.529V4.6c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C21.24 3 20.96 3 20.4 3H3.6c-.56 0-.84 0-1.054.109a1 1 0 0 0-.437.437C2 3.76 2 4.04 2 4.6v.67c0 .268 0 .403.033.528a1 1 0 0 0 .141.31c.073.106.175.194.378.37" /></svg>;
}
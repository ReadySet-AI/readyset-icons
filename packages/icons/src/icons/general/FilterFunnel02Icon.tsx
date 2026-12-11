import type { IconProps } from "../../types.js";
export function FilterFunnel02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.5 18.458v-5.347c0-.226 0-.339.024-.446a1 1 0 0 1 .104-.272c.053-.096.129-.18.28-.349l5.706-6.377c.756-.845 1.134-1.268 1.148-1.627a1 1 0 0 0-.362-.811C21.123 3 20.556 3 19.42 3H4.578C3.444 3 2.877 3 2.6 3.229a1 1 0 0 0-.363.81c.014.36.393.783 1.149 1.628l5.706 6.377c.15.169.226.253.28.35a1 1 0 0 1 .104.27c.024.108.024.221.024.447v6.707c0 .396 0 .594.083.72a.5.5 0 0 0 .315.213c.148.03.331-.043.699-.19l3.4-1.36c.181-.073.272-.109.339-.17a.5.5 0 0 0 .132-.195c.032-.084.032-.182.032-.378" /></svg>;
}
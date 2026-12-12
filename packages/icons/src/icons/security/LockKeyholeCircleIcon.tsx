import type { IconProps } from "../../types.js";
export function LockKeyholeCircleIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-7-2c0 .867-.368 1.649-.957 2.197-.213.198-.32.297-.36.374a.4.4 0 0 0-.055.22c-.002.086.033.192.104.404l.917 2.752c.119.355.178.533.142.675a.5.5 0 0 1-.216.3c-.123.078-.31.078-.685.078h-3.78c-.375 0-.562 0-.685-.078a.5.5 0 0 1-.216-.3c-.036-.142.023-.32.142-.675l.917-2.752c.071-.212.106-.318.104-.404a.4.4 0 0 0-.056-.22c-.04-.077-.146-.176-.36-.374A3 3 0 1 1 15 10" /></svg>;
}
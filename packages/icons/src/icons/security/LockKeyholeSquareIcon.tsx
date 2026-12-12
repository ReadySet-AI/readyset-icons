import type { IconProps } from "../../types.js";
export function LockKeyholeSquareIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7.8v8.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C5.28 21 6.12 21 7.8 21h8.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C21 18.72 21 17.88 21 16.2V7.8c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C18.72 3 17.88 3 16.2 3H7.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C3 5.28 3 6.12 3 7.8M15 10c0 .867-.368 1.649-.957 2.197-.213.198-.32.297-.36.374a.4.4 0 0 0-.055.22c-.002.086.033.192.104.404l.917 2.752c.119.355.178.533.142.675a.5.5 0 0 1-.216.3c-.123.078-.31.078-.685.078h-3.78c-.375 0-.562 0-.685-.078a.5.5 0 0 1-.216-.3c-.036-.142.023-.32.142-.675l.917-2.752c.071-.212.106-.318.104-.404a.4.4 0 0 0-.056-.22c-.04-.077-.146-.176-.36-.374A3 3 0 1 1 15 10" /></svg>;
}
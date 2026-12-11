import type { IconProps } from "../../types.js";
export function Star01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.494 8.32-4.891.715c-.515.075-.773.113-.892.239a.5.5 0 0 0-.132.409c.022.172.209.353.582.717l3.538 3.446c.11.107.165.16.2.225a.5.5 0 0 1 .06.183c.009.072-.004.148-.03.3l-.835 4.867c-.088.514-.132.77-.05.923a.5.5 0 0 0 .349.253c.17.031.4-.09.862-.332l4.373-2.3c.136-.072.204-.107.276-.121a.5.5 0 0 1 .192 0c.072.014.14.05.276.121l4.373 2.3c.461.242.692.363.862.332a.5.5 0 0 0 .348-.253c.083-.153.039-.41-.049-.923l-.835-4.867c-.026-.152-.039-.228-.03-.3a.5.5 0 0 1 .06-.183c.035-.064.09-.118.2-.225L20.84 10.4c.372-.364.559-.545.582-.717a.5.5 0 0 0-.133-.41c-.12-.125-.377-.163-.892-.238l-4.891-.715c-.152-.022-.228-.033-.295-.064a.5.5 0 0 1-.155-.113c-.05-.054-.084-.123-.152-.26l-2.187-4.43c-.23-.467-.345-.7-.502-.775a.5.5 0 0 0-.43 0c-.157.074-.272.308-.502.775l-2.187 4.43c-.068.137-.102.206-.152.26a.5.5 0 0 1-.155.113c-.067.03-.143.042-.295.064" /></svg>;
}
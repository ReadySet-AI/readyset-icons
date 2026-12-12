import type { IconProps } from "../../types.js";
export function Stars01Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m6.5 13-.784 1.569c-.266.53-.399.796-.576 1.026a3 3 0 0 1-.545.545c-.23.177-.495.31-1.026.575L2 17.5l1.569.785c.53.265.796.398 1.026.575a3 3 0 0 1 .545.545c.177.23.31.495.576 1.026L6.5 22l.784-1.569c.266-.53.399-.796.576-1.026a3 3 0 0 1 .545-.545c.23-.177.495-.31 1.026-.575L11 17.5l-1.569-.785c-.53-.265-.796-.398-1.026-.575a3 3 0 0 1-.545-.545c-.177-.23-.31-.495-.576-1.026zM15 2l-1.179 3.064c-.282.734-.423 1.1-.642 1.409a3 3 0 0 1-.706.706c-.309.22-.675.36-1.409.642L8 9l3.064 1.179c.734.282 1.1.423 1.409.642a3 3 0 0 1 .706.706c.22.309.36.675.642 1.409L15 16l1.179-3.064c.282-.734.423-1.1.642-1.409a3 3 0 0 1 .706-.706c.309-.22.675-.36 1.409-.642L22 9l-3.064-1.179c-.734-.282-1.1-.423-1.409-.642a3 3 0 0 1-.706-.706c-.22-.309-.36-.675-.642-1.409z" /></svg>;
}
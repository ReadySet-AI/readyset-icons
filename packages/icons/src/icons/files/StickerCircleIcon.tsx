import type { IconProps } from "../../types.js";
export function StickerCircleIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.884 2C17.47 2 22 6.53 22 12.117c0 4.535-2.984 8.373-7.095 9.658-.264.083-.395.124-.56.12a1.1 1.1 0 0 1-.42-.103c-.147-.073-.26-.186-.485-.411L2.62 10.56c-.225-.226-.338-.339-.411-.486-.06-.12-.1-.286-.103-.42-.004-.165.037-.296.12-.56C3.51 4.984 7.347 2 11.882 2M4.175 9.708q-.368 0-.728.026c-.42.03-.63.045-.76.167a.53.53 0 0 0-.155.414c.018.177.18.339.503.662l9.989 9.989c.323.323.484.484.662.502a.53.53 0 0 0 .413-.154c.123-.13.137-.34.167-.76q.026-.36.026-.729c0-5.587-4.53-10.117-10.117-10.117" /></svg>;
}
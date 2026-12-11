import type { IconProps } from "../../types.js";
export function Home05Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10.566V17.8c0 1.12 0 1.68-.218 2.108a2 2 0 0 1-.874.874C19.48 21 18.92 21 17.8 21h-2c-.28 0-.42 0-.527-.055a.5.5 0 0 1-.218-.218C15 20.62 15 20.48 15 20.2v-6.6c0-.56 0-.84-.109-1.054a1 1 0 0 0-.437-.437C14.24 12 13.96 12 13.4 12h-2.8c-.56 0-.84 0-1.054.11a1 1 0 0 0-.437.437C9 12.76 9 13.04 9 13.6v6.6c0 .28 0 .42-.055.527a.5.5 0 0 1-.218.218c-.107.055-.247.055-.527.055h-2c-1.12 0-1.68 0-2.108-.218a2 2 0 0 1-.874-.874C3 19.48 3 18.92 3 17.8v-7.235c0-.575 0-.862.074-1.126a2 2 0 0 1 .318-.65c.163-.221.39-.398.843-.75l6.783-5.275c.351-.274.527-.41.72-.463a1 1 0 0 1 .523 0c.194.053.37.19.721.463l6.783 5.275c.453.352.68.529.843.75.145.195.252.416.318.65.074.264.074.551.074 1.126" /></svg>;
}
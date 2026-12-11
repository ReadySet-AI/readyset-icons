import type { IconProps } from "../../types.js";
export function Home02Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 21v-7.4c0-.56 0-.84.109-1.053a1 1 0 0 1 .437-.437C9.76 12 10.04 12 10.6 12h2.8c.56 0 .84 0 1.054.11a1 1 0 0 1 .437.437C15 12.76 15 13.04 15 13.6V21M11.018 2.765 4.235 8.04c-.453.352-.68.529-.843.75a2 2 0 0 0-.318.65C3 9.704 3 9.99 3 10.566V17.8c0 1.12 0 1.68.218 2.108a2 2 0 0 0 .874.874C4.52 21 5.08 21 6.2 21h11.6c1.12 0 1.68 0 2.108-.218a2 2 0 0 0 .874-.874C21 19.48 21 18.92 21 17.8v-7.235c0-.575 0-.862-.074-1.126a2 2 0 0 0-.318-.65c-.163-.221-.39-.398-.843-.75l-6.783-5.275c-.351-.274-.527-.41-.72-.463a1 1 0 0 0-.523 0c-.194.053-.37.19-.721.463" /></svg>;
}
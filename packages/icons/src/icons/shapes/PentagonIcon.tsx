import type { IconProps } from "../../types.js";
export function PentagonIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m2.942 8.825 8.118-5.892c.338-.245.507-.368.692-.415a1 1 0 0 1 .497 0c.184.047.353.17.691.415l8.119 5.892c.338.245.507.368.61.53a1 1 0 0 1 .153.473c.012.19-.052.389-.182.787l-3.1 9.53c-.13.398-.194.596-.315.743a1 1 0 0 1-.403.292c-.177.07-.386.07-.803.07H6.982c-.418 0-.626 0-.804-.07a1 1 0 0 1-.402-.292c-.122-.147-.186-.345-.316-.742l-3.1-9.532c-.13-.397-.194-.596-.182-.786a1 1 0 0 1 .154-.474c.102-.16.272-.284.61-.53" /></svg>;
}
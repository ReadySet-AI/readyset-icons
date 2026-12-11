import type { IconProps } from "../../types.js";
export function CodepenIcon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12 9-7.936 5.158c-.688.447-1.032.67-1.151.954a1 1 0 0 0 0 .775M12 9l7.936 5.158c.688.447 1.032.67 1.151.954a1 1 0 0 1 0 .775M12 9V2.5M12 15 4.064 9.84c-.688-.447-1.032-.67-1.151-.954a1 1 0 0 1 0-.775M12 15l7.936-5.159c.688-.447 1.032-.67 1.151-.954a1 1 0 0 0 0-.775M12 15v6.5m9.272-5.527-8.4 5.46c-.316.205-.473.308-.643.348-.15.035-.307.035-.457 0-.17-.04-.328-.143-.644-.348l-8.4-5.46c-.266-.173-.399-.26-.495-.375a1 1 0 0 1-.189-.347C2 15.107 2 14.949 2 14.63V9.368c0-.317 0-.476.044-.62a1 1 0 0 1 .189-.347c.096-.115.229-.202.495-.375l8.4-5.46c.316-.205.473-.307.643-.347a1 1 0 0 1 .457 0c.17.04.328.142.644.347l8.4 5.46c.266.173.399.26.495.375a1 1 0 0 1 .189.347c.044.144.044.303.044.62v5.263c0 .318 0 .476-.044.62a1 1 0 0 1-.189.347c-.096.116-.229.202-.495.375" /></svg>;
}
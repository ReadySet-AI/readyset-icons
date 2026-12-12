import type { IconProps } from "../../types.js";
export function Mail04Icon({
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
  return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={size} height={size} color={color} className={className} strokeWidth={strokeWidth} {...ariaProps} {...props}><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.256 2.634 3.032 7.33c-.344.223-.516.335-.576.477a.5.5 0 0 0 0 .387c.06.142.232.254.576.477l7.224 4.696c.631.41.947.615 1.287.695.3.07.613.07.914 0 .34-.08.656-.285 1.287-.695l7.224-4.696c.344-.223.516-.335.576-.477a.5.5 0 0 0 0-.387c-.06-.142-.232-.254-.576-.477l-7.224-4.696c-.631-.41-.947-.616-1.287-.695a2 2 0 0 0-.914 0c-.34.08-.656.285-1.287.695L2.728 7.527c-.266.173-.399.26-.495.375a1 1 0 0 0-.189.347C2 8.393 2 8.551 2 8.87V16.2c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 21 5.12 21 6.8 21h10.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.31C22 18.72 22 17.88 22 16.2V8.87c0-.318 0-.476-.044-.62a1 1 0 0 0-.189-.347c-.096-.115-.229-.202-.495-.375l-7.528-4.893" /></svg>;
}
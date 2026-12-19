import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Round an SVG coordinate to two decimals. Trigonometry can differ in the last digit between the
 * server and the browser, which makes React report a hydration mismatch.
 */
export function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

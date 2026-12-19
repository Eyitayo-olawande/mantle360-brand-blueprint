import { cn } from "@/lib/utils";

/**
 * Mantle360 logo, shipped as supplied by the brand owner (do not redraw or recolor it).
 * Files live in public/images/brand. `tone` names the background the logo sits on:
 * "light" is the dark-lettered logo for light backgrounds, "dark" is the white-lettered one for navy.
 */
type Tone = "light" | "dark";

// Intrinsic sizes of the 960px files, so the browser reserves space before the image loads.
const LOGO_SIZE: Record<Tone, { width: number; height: number }> = {
  light: { width: 960, height: 170 },
  dark: { width: 960, height: 177 },
};
const MARK_SIZE: Record<Tone, { width: number; height: number }> = {
  light: { width: 320, height: 223 },
  dark: { width: 320, height: 230 },
};

/** The full logo. Set the display size with a height class, for example `h-9 w-auto`. */
export function Logo({ tone = "light", className, eager = false }: { tone?: Tone; className?: string; eager?: boolean }) {
  const { width, height } = LOGO_SIZE[tone];
  return (
    <img
      src={`/images/brand/logo-${tone}-960.webp`}
      srcSet={`/images/brand/logo-${tone}-480.webp 480w, /images/brand/logo-${tone}-960.webp 960w`}
      sizes="(min-width: 768px) 240px, 200px"
      alt="Mantle360"
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={cn("select-none", className)}
    />
  );
}

/** The M mark alone, for small spots next to text. Decorative: the text beside it names the brand. */
export function LogoMark({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  const { width, height } = MARK_SIZE[tone];
  return (
    <img
      src={`/images/brand/mark-${tone}.webp`}
      alt=""
      aria-hidden
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn("select-none object-contain", className)}
    />
  );
}

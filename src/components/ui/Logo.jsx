import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/ui";

/**
 * Bitots brand lockup: the real logo mark (/public/bitots-logo.jpeg, ~1:1) + wordmark.
 * `priority` should be set only where the logo is above the fold (navbar).
 */
export default function Logo({ className, size = 32, priority = false, tone = "dark", showWordmark = true }) {
  const { src, width, height, alt } = siteConfig.logo;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={src}
        width={width}
        height={height}
        alt={showWordmark ? "" : alt}
        priority={priority}
        sizes={`${size}px`}
        style={{ width: size, height: "auto" }}
        className="rounded-[6px]"
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-display text-[19px] font-semibold tracking-tight",
            tone === "dark" ? "text-ink-950" : "text-white",
          )}
        >
          Bitots
        </span>
      ) : null}
    </span>
  );
}

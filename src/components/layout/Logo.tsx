import Image from "next/image";
import Link from "next/link";

/**
 * The exact prl.gg logo lockup, rebuilt from the live site's markup and CSS:
 * icon (/brand/prl-icon.svg, 40px), the original wordmark SVG (1.02rem tall)
 * and the "Personal Redirect Link" sub-line (0.605rem, 600, 0.15em tracking,
 * uppercase, 4px gap). `inverted` uses the white wordmark for dark backgrounds.
 */
export function Logo({ inverted = false, showSub = true }: { inverted?: boolean; showSub?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-[11px]" aria-label="PRL.gg Personal Redirect Link, Home">
      <Image
        src="/brand/prl-icon.svg"
        alt=""
        aria-hidden
        width={40}
        height={40}
        unoptimized
        priority
        className="size-9 shrink-0 transition duration-300 ease-[var(--ease-brand)] group-hover:-rotate-6 group-hover:scale-[1.04] group-hover:drop-shadow-[0_8px_14px_#2fd39b59] sm:size-10"
      />
      <span className="flex flex-col leading-none">
        {/* Original wordmark files: forest on light backgrounds, white on dark ones (footer, dark theme). */}
        {!inverted && (
          <Image src="/brand/prl-wordmark.svg" alt="PRL.gg" width={58} height={16} unoptimized priority className="block h-[0.95rem] w-auto sm:h-[1.02rem] dark:hidden" />
        )}
        <Image
          src="/brand/prl-wordmark-white.svg"
          alt={inverted ? "PRL.gg" : ""}
          aria-hidden={inverted ? undefined : true}
          width={58}
          height={16}
          unoptimized
          priority
          className={`h-[0.95rem] w-auto sm:h-[1.02rem] ${inverted ? "block" : "hidden dark:block"}`}
        />
        {showSub && (
          <span className={`mt-1 text-[0.605rem] font-semibold tracking-[0.15em] uppercase max-[400px]:hidden ${inverted ? "text-[#e2eee880]" : "text-ink-500"}`}>
            Personal Redirect Link
          </span>
        )}
      </span>
    </Link>
  );
}

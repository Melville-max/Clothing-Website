import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface ButtonProps {
  children: ReactNode;
  /** light = for dark backgrounds (ivory wipe). dark = for ivory backgrounds (navy wipe). */
  variant?: "light" | "dark" | "dark-beige";
  arrow?: boolean;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  full?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * OAKORY signature button: transparent + thin beige border; on hover a colour
 * directionally wipes across (clip-path, ~640ms) while the label flips and the
 * ↗ arrow drifts up and right (~400ms). Reverses smoothly on leave.
 */
export default function Button({
  children,
  variant = "light",
  arrow = true,
  onClick,
  href,
  type = "button",
  disabled,
  full,
  className,
  ariaLabel,
}: ButtonProps) {
  const cls = cn(
    "btn",
    variant === "dark" && "btn-dark",
    variant === "dark-beige" && "btn-dark-beige",
    full && "w-full",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden>
          ↗
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

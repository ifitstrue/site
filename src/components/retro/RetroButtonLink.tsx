import type { ReactNode } from "react";

type RetroButtonLinkProps = {
  href: string;
  children: ReactNode;
  "aria-label"?: string;
  download?: boolean;
  className?: string;
};

export function RetroButtonLink({
  href,
  children,
  "aria-label": ariaLabel,
  download = false,
  className,
}: RetroButtonLinkProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      download={download || undefined}
      className={["retro-button", className].filter(Boolean).join(" ")}
    >
      {children}
    </a>
  );
}

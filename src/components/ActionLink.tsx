import Link from "next/link";
import type { ReactNode } from "react";
export default function ActionLink({
  href,
  children,
  variant = "primary",
  onNavigate,
}: {
  href: string;
  children: ReactNode;
  onNavigate?: () => void;
  variant?: "primary" | "text" | "light" | "outline";
}) {
  const className =
    variant === "text"
      ? "rf-text-link"
      : `rf-action${variant === "primary" ? "" : ` rf-action-${variant}`}`;
  return (
    <Link href={href} className={className} onNavigate={onNavigate}>
      {children}
    </Link>
  );
}

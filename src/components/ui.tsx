import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Small uppercase section label with an amber rule.
 * `tone` describes the surface it sits on: "onLight" → dark text, "onDark" → light text.
 */
export function Eyebrow({
  children,
  tone = "onLight",
  className,
}: {
  children: ReactNode;
  tone?: "onLight" | "onDark";
  className?: string;
}) {
  return (
    <p className={cn("eyebrow", tone === "onDark" ? "text-white/70" : "text-ocean-deep", className)}>
      <span aria-hidden="true" className="eyebrow-mark" />
      {children}
    </p>
  );
}

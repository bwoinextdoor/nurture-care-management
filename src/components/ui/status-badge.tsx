import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const styles = { neutral: "bg-muted text-muted-foreground", warning: "bg-amber-100 text-amber-900", danger: "bg-red-100 text-red-800", success: "bg-lime-100 text-lime-900", info: "bg-blue-100 text-blue-900" };

export function StatusBadge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: keyof typeof styles }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", styles[tone], className)} {...props} />;
}

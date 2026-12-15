import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const WIDTHS = {
  narrow: "max-w-xl",
  reading: "max-w-3xl",
  wide: "max-w-6xl",
} as const;

interface PageContainerProps {
  children: ReactNode;
  width?: keyof typeof WIDTHS;
  className?: string;
}

/** Consistent side padding and max width for page content. */
export function PageContainer({ children, width = "wide", className }: PageContainerProps) {
  return <div className={cn("mx-auto w-full px-5 sm:px-8", WIDTHS[width], className)}>{children}</div>;
}

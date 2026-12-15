import type { ReactNode } from "react";

import { Fox } from "./Fox";

interface EmptyStateProps {
  title: string;
  description: string;
  action: ReactNode;
}

/** Friendly "nothing here yet" panel led by the fox. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="paper-card mx-auto flex max-w-md flex-col items-center px-6 py-10 text-center">
      <Fox pose="lantern" decorative className="w-36" />
      <h2 className="mt-5 text-xl font-bold text-ink">{title}</h2>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-6 w-full">{action}</div>
    </div>
  );
}

import { useCanGoBack, useNavigate, useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";

import { cn } from "@/lib/utils";

interface BackButtonProps {
  className?: string;
  label?: string;
}

/** Goes to the previous page, or home when the visitor landed here directly. */
export function BackButton({ className, label = "뒤로" }: BackButtonProps) {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();

  return (
    <button
      type="button"
      onClick={() => {
        if (canGoBack) router.history.back();
        else void navigate({ to: "/" });
      }}
      className={cn(
        "-ml-2 inline-flex h-11 cursor-pointer items-center gap-0.5 rounded-full pl-2 pr-4 text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <ChevronLeft className="size-5" aria-hidden="true" />
      {label}
    </button>
  );
}

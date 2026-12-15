import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Fox } from "./Fox";

interface ComingSoonDialogProps {
  /** The button that opens the dialog. */
  trigger: ReactNode;
  title: string;
  description: string;
}

/** Honest "not built yet" answer for features that are still on the roadmap. */
export function ComingSoonDialog({ trigger, title, description }: ComingSoonDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-[calc(100vw-2rem)] rounded-3xl border-border bg-ivory p-6 sm:max-w-md sm:rounded-3xl">
        <Fox pose="lantern" decorative className="mx-auto w-28" />
        <DialogHeader className="text-center sm:text-center">
          <span className="mx-auto mb-1 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
            준비 중
          </span>
          <DialogTitle className="font-display text-xl text-ink">{title}</DialogTitle>
          <DialogDescription className="text-[0.9375rem] leading-relaxed text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col gap-2 sm:flex-col sm:space-x-0">
          <Button asChild variant="brand" size="touch" className="w-full">
            <Link to="/saju/input">나의 사주 먼저 보기</Link>
          </Button>
          <DialogClose asChild>
            <Button variant="soft" size="touch" className="w-full">
              닫기
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

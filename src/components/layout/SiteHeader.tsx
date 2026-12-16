import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BRAND, NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  // Preview, report and checkout all belong to the "나의 사주" flow.
  const inSajuFlow = pathname.startsWith("/saju") || pathname === "/checkout";
  const flowActive = (to: string) => (to === "/saju/input" && inSajuFlow ? "bg-secondary text-ink" : "");

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "rounded-full px-4 py-2 text-[0.9375rem] font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-ink",
                flowActive(item.to),
              )}
              activeProps={{ className: "bg-secondary text-ink" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="size-11 rounded-full p-0 md:hidden [&_svg]:size-6"
              aria-label="메뉴 열기"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[86%] max-w-sm flex-col border-border bg-background p-6">
            <SheetHeader className="text-left">
              <SheetTitle className="font-display text-xl text-ink">{BRAND.name}</SheetTitle>
              <SheetDescription className="text-sm text-muted-foreground">{BRAND.concept}</SheetDescription>
            </SheetHeader>
            <nav aria-label="모바일 메뉴" className="mt-6 flex flex-col gap-1.5">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true }}
                className="rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground"
                activeProps={{ className: "bg-secondary text-ink" }}
              >
                홈
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={cn("rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground", flowActive(item.to))}
                  activeProps={{ className: "bg-secondary text-ink" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button asChild variant="brand" size="xl" className="mt-auto w-full">
              <Link to="/saju/input" onClick={() => setOpen(false)}>
                나의 사주 알아보기
              </Link>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

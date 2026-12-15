import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { Product, ProductId } from "@/types/saju";

const SEALS: Record<ProductId, string> = {
  saju: "命",
  compatibility: "緣",
  reunion: "憶",
  daily: "日",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={product.to}
      className="paper-card group flex h-full flex-col p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-soft font-display text-xl font-bold text-gold-deep ring-1 ring-gold/50"
        >
          {SEALS[product.id]}
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
          {product.priceLabel}
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-gold-deep">{product.tagline}</p>
      <h3 className="mt-1 text-xl font-bold text-ink">{product.title}</h3>
      <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
        {product.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-primary">
        자세히 보기
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

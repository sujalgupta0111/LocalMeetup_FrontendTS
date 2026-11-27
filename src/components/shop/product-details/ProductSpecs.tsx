import React from "react";
import { CheckCircle2 } from "lucide-react";
import type { ProductSpecification } from "@/types/shop";

interface ProductSpecsProps {
  highlights: string[];
  specifications: ProductSpecification[];
}

export const ProductSpecs: React.FC<ProductSpecsProps> = ({
  highlights,
  specifications,
}) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 rounded-2xl border border-border bg-card p-5">
      {/* Highlights */}
      {highlights.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Key Highlights
          </h3>
          <ul className="space-y-2">
            {highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Specifications Table */}
      {specifications.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Specifications
          </h3>
          <dl className="divide-y divide-border/50 rounded-xl border border-border/60 bg-muted/20">
            {specifications.map((spec, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm"
              >
                <dt className="text-muted-foreground font-medium">
                  {spec.label}
                </dt>
                <dd className="text-foreground font-semibold text-right">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
};

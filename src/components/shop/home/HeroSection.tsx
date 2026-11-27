import React from "react";
import { ArrowRight, Sparkles, Tag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onExploreDeals: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCatalog,
  onExploreDeals,
}) => {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Main Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950 p-6 sm:p-10 text-white lg:col-span-2 flex flex-col justify-between min-h-[280px]">
        <div className="relative z-10 max-w-lg space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="size-3.5 text-amber-300" />
            Season Finale Collection
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl leading-tight">
            Upgrade Your Everyday Tech & Lifestyle
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            Discover curated audio gear, ergonomic desk setups, and minimalist
            fashion with up to 40% seasonal savings.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              type="button"
              onClick={onExploreCatalog}
              className="rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-bold gap-1.5"
            >
              Shop Collection
              <ArrowRight className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onExploreDeals}
              className="rounded-xl border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold"
            >
              View Top Discounts
            </Button>
          </div>
        </div>

        {/* Decorative Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 size-72 rounded-full bg-violet-500/30 blur-3xl"
        />
      </div>

      {/* Side Promotional Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
        <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Tag className="size-5" />
            </div>
            <span className="rounded-full bg-red-600/10 px-2.5 py-0.5 text-[11px] font-bold text-red-600 dark:text-red-400">
              Limited Time
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-base font-bold text-foreground">
              Flash Deals & Price Drops
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Save up to 36% on top-rated headphones, sneakers, and home lighting.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Truck className="size-5" />
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              Fast Shipping
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-base font-bold text-foreground">
              Free Delivery Above ₹499
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Enjoy express doorstep delivery and hassle-free returns on all
              orders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

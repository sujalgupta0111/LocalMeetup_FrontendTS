import React from "react";
import { CreditCard, Smartphone, Landmark, Banknote, AlertCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import type { PaymentMethodType, PaymentMethodOption } from "@/types/shop";
import { cn } from "@/lib/utils";

interface PaymentStepProps {
  selectedMethod: PaymentMethodType;
  onSelectMethod: (method: PaymentMethodType) => void;
  isDemoCheckout: boolean;
  demoModeConfirmed: boolean;
  onToggleDemoConfirmed: (checked: boolean) => void;
}

const PAYMENT_OPTIONS: Array<
  PaymentMethodOption & { icon: React.ReactNode }
> = [
  {
    id: "cod",
    label: "Cash / Pay on Delivery",
    description: "Pay when your package arrives at your doorstep",
    requiresBackendGateway: false,
    enabled: true,
    icon: <Banknote className="size-4 text-emerald-500" />,
  },
  {
    id: "upi",
    label: "UPI (Requires Backend Gateway)",
    description: "Backend payment gateway integration pending",
    requiresBackendGateway: true,
    enabled: true,
    icon: <Smartphone className="size-4 text-primary" />,
  },
  {
    id: "card",
    label: "Credit / Debit Card (Requires Backend Gateway)",
    description: "Backend payment gateway integration pending",
    requiresBackendGateway: true,
    enabled: true,
    icon: <CreditCard className="size-4 text-sky-500" />,
  },
  {
    id: "netbanking",
    label: "Net Banking (Requires Backend Gateway)",
    description: "Backend payment gateway integration pending",
    requiresBackendGateway: true,
    enabled: true,
    icon: <Landmark className="size-4 text-amber-500" />,
  },
];

export const PaymentStep: React.FC<PaymentStepProps> = ({
  selectedMethod,
  onSelectMethod,
  isDemoCheckout,
  demoModeConfirmed,
  onToggleDemoConfirmed,
}) => {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-center gap-2">
        <CreditCard className="size-5 text-primary" />
        <h2 className="text-base font-bold text-foreground">
          3. Payment Method
        </h2>
      </div>

      {isDemoCheckout && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-300">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <div className="space-y-1">
            <p className="font-bold">Demo Checkout Mode Active</p>
            <p className="leading-relaxed">
              No live payment gateway or backend checkout API is connected yet.
              Placing an order records a local demo order without charging any
              payment method.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {PAYMENT_OPTIONS.map((opt) => {
          const active = selectedMethod === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectMethod(opt.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all",
                active
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border hover:bg-muted/40"
              )}
            >
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                {opt.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-foreground">{opt.label}</p>
                <p className="text-xs text-muted-foreground">
                  {opt.description}
                </p>
              </div>
              <span
                className={cn(
                  "size-4 rounded-full border-2",
                  active
                    ? "border-primary bg-primary"
                    : "border-muted-foreground/40"
                )}
              />
            </button>
          );
        })}
      </div>

      {isDemoCheckout && (
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border/60 bg-muted/30 p-3 text-xs font-semibold text-foreground">
          <Checkbox
            checked={demoModeConfirmed}
            onCheckedChange={(val) => onToggleDemoConfirmed(Boolean(val))}
          />
          <span>
            I understand this is a local demo order simulation and no real
            payment will be processed.
          </span>
        </label>
      )}
    </div>
  );
};

import React, { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shippingAddressSchema } from "@/validations/shop";
import type { ShippingAddress } from "@/types/shop";
import { cn } from "@/lib/utils";

interface AddressStepProps {
  addresses: ShippingAddress[];
  selectedAddressId: string;
  onSelectAddress: (id: string) => void;
  onSaveAddress: (addr: Omit<ShippingAddress, "id">, editId?: string) => void;
  onDeleteAddress: (id: string) => void;
}

const EMPTY_FORM: Omit<ShippingAddress, "id"> = {
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  label: "Home",
  isDefault: false,
};

export const AddressStep: React.FC<AddressStepProps> = ({
  addresses,
  selectedAddressId,
  onSelectAddress,
  onSaveAddress,
  onDeleteAddress,
}) => {
  const [showForm, setShowForm] = useState(addresses.length === 0);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState<Omit<ShippingAddress, "id">>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  const handleEdit = (addr: ShippingAddress) => {
    setEditingId(addr.id);
    setForm({
      fullName: addr.fullName,
      phone: addr.phone,
      addressLine1: addr.addressLine1,
      addressLine2: addr.addressLine2 || "",
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode,
      country: addr.country,
      label: addr.label,
      isDefault: addr.isDefault,
    });
    setShowForm(true);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = shippingAddressSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Invalid address details");
      return;
    }

    onSaveAddress(parsed.data, editingId);
    setForm(EMPTY_FORM);
    setEditingId(undefined);
    setShowForm(false);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="size-5 text-primary" />
          <h2 className="text-base font-bold text-foreground">
            1. Delivery Address
          </h2>
        </div>

        {!showForm && (
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => {
              setEditingId(undefined);
              setForm(EMPTY_FORM);
              setShowForm(true);
            }}
            className="gap-1 rounded-xl"
          >
            <Plus className="size-3.5" />
            Add Address
          </Button>
        )}
      </div>

      {/* Saved Addresses */}
      {addresses.length > 0 && !showForm && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {addresses.map((addr) => {
            const isSelected = addr.id === selectedAddressId;
            return (
              <div
                key={addr.id}
                onClick={() => onSelectAddress(addr.id)}
                className={cn(
                  "relative rounded-xl border p-3.5 cursor-pointer transition-all",
                  isSelected
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/40"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase text-foreground">
                    {addr.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(addr);
                      }}
                      aria-label="Edit address"
                      className="p-1 text-muted-foreground hover:text-foreground"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteAddress(addr.id);
                      }}
                      aria-label="Delete address"
                      className="p-1 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-sm font-bold text-foreground">
                  {addr.fullName}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {addr.addressLine1}
                  {addr.addressLine2 ? `, ${addr.addressLine2}` : ""}
                </p>
                <p className="text-xs text-muted-foreground">
                  {addr.city}, {addr.state} {addr.postalCode}, {addr.country}
                </p>
                <p className="text-xs font-medium text-foreground mt-1">
                  Phone: {addr.phone}
                </p>

                {isSelected && (
                  <span className="absolute right-3 bottom-3 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Address Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="space-y-3 pt-1">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Full Name *"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="h-9 rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="h-9 rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <input
            type="text"
            placeholder="Street Address / House No. *"
            value={form.addressLine1}
            onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
            className="h-9 w-full rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />

          <input
            type="text"
            placeholder="Apartment, Suite, Landmark (Optional)"
            value={form.addressLine2}
            onChange={(e) => setForm({ ...form, addressLine2: e.target.value })}
            className="h-9 w-full rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <input
              type="text"
              placeholder="City *"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="h-9 rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              placeholder="State *"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="h-9 rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              placeholder="Postal Code *"
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              className="h-9 rounded-xl border border-input-border bg-input px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            <select
              aria-label="Address label"
              value={form.label}
              onChange={(e) =>
                setForm({
                  ...form,
                  label: e.target.value as "Home" | "Work" | "Other",
                })
              }
              className="h-9 rounded-xl border border-input-border bg-input px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="Home">Home</option>
              <option value="Work">Work</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {error && (
            <p className="text-xs font-medium text-destructive">{error}</p>
          )}

          <div className="flex justify-end gap-2 pt-1">
            {addresses.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(undefined);
                }}
              >
                Cancel
              </Button>
            )}
            <Button type="submit" size="sm" className="rounded-xl font-semibold">
              {editingId ? "Update Address" : "Save & Use Address"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

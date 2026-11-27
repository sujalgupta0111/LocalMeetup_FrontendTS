import { describe, it, expect } from "vitest";
import { mockShopService } from "../mockShopService";
import {
  shippingAddressSchema,
  productReviewSchema,
} from "@/validations/shop";

describe("mockShopService & validations", () => {
  it("should search products by name, brand, or category", async () => {
    const res = await mockShopService.getProducts({ searchQuery: "Sony" });
    expect(res.items.length).toBeGreaterThan(0);
    expect(res.items.every((p) => p.brand === "Sony")).toBe(true);
  });

  it("should apply combined filters (category + price range + inStockOnly)", async () => {
    const res = await mockShopService.getProducts({
      categories: ["electronics"],
      minPrice: 5000,
      maxPrice: 20000,
      inStockOnly: true,
    });
    expect(
      res.items.every(
        (p) =>
          p.categorySlug === "electronics" &&
          p.price >= 5000 &&
          p.price <= 20000 &&
          p.availability !== "out_of_stock"
      )
    ).toBe(true);
  });

  it("should sort products by price ascending and descending", async () => {
    const asc = await mockShopService.getProducts({ sortBy: "price_asc" });
    for (let i = 0; i < asc.items.length - 1; i++) {
      expect(asc.items[i].price).toBeLessThanOrEqual(asc.items[i + 1].price);
    }

    const desc = await mockShopService.getProducts({ sortBy: "price_desc" });
    for (let i = 0; i < desc.items.length - 1; i++) {
      expect(desc.items[i].price).toBeGreaterThanOrEqual(
        desc.items[i + 1].price
      );
    }
  });

  it("should validate shipping address and review schemas", () => {
    const badAddr = shippingAddressSchema.safeParse({ fullName: "A" });
    expect(badAddr.success).toBe(false);

    const goodAddr = shippingAddressSchema.safeParse({
      fullName: "Chirag Sharma",
      phone: "+91 9876543210",
      addressLine1: "42 MG Road, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560038",
      country: "India",
      label: "Home",
    });
    expect(goodAddr.success).toBe(true);

    const badRev = productReviewSchema.safeParse({
      rating: 5,
      title: "Hi",
      description: "Short",
    });
    expect(badRev.success).toBe(false);
  });
});

import { z } from "zod";

export const quantitySchema = z
  .number()
  .int("Quantity must be a whole number")
  .min(1, "Minimum quantity is 1")
  .max(99, "Maximum quantity per order is 99");

export const shippingAddressSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{8,15}$/, "Enter a valid phone number"),
  addressLine1: z
    .string()
    .trim()
    .min(5, "Street address is required")
    .max(150, "Address line is too long"),
  addressLine2: z.string().trim().max(150).optional(),
  city: z.string().trim().min(2, "City is required").max(60),
  state: z.string().trim().min(2, "State is required").max(60),
  postalCode: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9\s-]{4,10}$/, "Enter a valid postal code"),
  country: z.string().trim().min(2, "Country is required").max(60),
  label: z.enum(["Home", "Work", "Other"]),
  isDefault: z.boolean().optional(),
});

export type ShippingAddressFormData = z.infer<typeof shippingAddressSchema>;

export const productReviewSchema = z.object({
  rating: z
    .number()
    .int()
    .min(1, "Please select a rating between 1 and 5")
    .max(5),
  title: z
    .string()
    .trim()
    .min(3, "Review title must be at least 3 characters")
    .max(100, "Title must be 100 characters or less"),
  description: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters in your review")
    .max(1000, "Review must be 1000 characters or less"),
});

export type ProductReviewFormData = z.infer<typeof productReviewSchema>;

export const checkoutValidationSchema = z.object({
  addressId: z.string().min(1, "Please select a delivery address"),
  paymentMethod: z.enum(["card", "upi", "netbanking", "cod"]),
  demoModeConfirmed: z.boolean().refine((val) => val === true, {
    message: "Please acknowledge demo checkout mode before proceeding",
  }),
});

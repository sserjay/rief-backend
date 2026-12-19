import { z } from "zod";

// Business Schema
export const businessSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  handle: z
    .string()
    .min(3, "Handle must be at least 3 characters")
    .max(50)
    .regex(
      /^[a-z0-9-]+$/,
      "Only lowercase letters, numbers and hyphens allowed",
    ),
  description: z.string().max(500).optional(),
});

// Business Details Schema
export const businessDetailsSchema = z.object({
  type: z.enum(["ONLINE", "LOCAL", "BOTH"]),
  location: z.string().optional(),
  contactNumber: z.string().optional(),
  contactEmail: z.email().optional().or(z.literal("")),
});

// Update business
export const updateBusinessSchema = businessSchema.partial();

// Update business details
export const updateBusinessDetailsSchema = businessDetailsSchema.partial();

// Create business & business details
export const createBusinessSchema = z.object({
  business: businessSchema,
  businessDetails: businessDetailsSchema,
});

export type BusinessInput = z.infer<typeof businessSchema>;
export type BusinessDetailsInput = z.infer<typeof businessDetailsSchema>;
export type CreateBusinessInput = z.infer<typeof createBusinessSchema>;

export type UpdateBusinessInput = z.infer<typeof updateBusinessSchema>;
export type UpdateBusinessDetailsInput = z.infer<
  typeof updateBusinessDetailsSchema
>;

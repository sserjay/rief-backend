import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { businessService } from "./service";
import {
  createBusinessSchema,
  updateBusinessDetailsSchema,
  updateBusinessSchema,
} from "./schema";

export const businessModule = new Elysia({
  prefix: "/business",
  tags: ["Business"],
})
  .use(authGuard)

  // Get current user's business
  .get(
    "",
    ({ user }) => {
      return businessService.getBusinessByUserId(user.id);
    },
    {
      auth: true,
      detail: {
        summary: "Get current user's business",
        description:
          "Retrieves the business profile associated with the authenticated user.",
      },
    },
  )

  // Get public business profile
  .get(
    "/:handle",
    ({ params: { handle } }) => {
      return businessService.getBusinessByHandle(handle);
    },
    {
      detail: {
        summary: "Get public business profile",
        description:
          "Retrieves a publicly accessible business profile using its unique handle.",
      },
    },
  )

  // Create business
  .post(
    "",
    ({ user, body }) => {
      return businessService.createBusiness(user.id, body);
    },
    {
      auth: true,
      body: createBusinessSchema,
      detail: {
        summary: "Create a new business",
        description:
          "Creates a business profile for the authenticated user, including basic business information and contact details.",
      },
    },
  )

  // Update business
  .patch(
    "",
    ({ user, body }) => businessService.updateBusiness(user.id, body),
    {
      auth: true,
      body: updateBusinessSchema,
      detail: {
        summary: "Update business information",
        description:
          "Updates the authenticated user's business profile. Only the provided fields will be modified.",
      },
    },
  )

  // Update business details
  .patch(
    "/details",
    ({ user, body }) => businessService.updateBusinessDetails(user.id, body),
    {
      auth: true,
      body: updateBusinessDetailsSchema,
      detail: {
        summary: "Update business details",
        description:
          "Updates additional business information, including business type, location, phone number and contact email. Only the provided fields will be modified.",
      },
    },
  )

  // Delete business
  .delete("", ({ user }) => businessService.deleteBusiness(user.id), {
    auth: true,
    detail: {
      summary: "Delete business",
      description:
        "Permanently deletes the authenticated user's business and its associated details.",
    },
  });

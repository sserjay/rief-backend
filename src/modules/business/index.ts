import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { businessService } from "./service";
import { createBusinessSchema } from "./schema";

export const businessModule = new Elysia({
  prefix: "/business",
  tags: ["Business"],
})
  .use(authGuard)
  .get(
    "/me",
    ({ user }) => {
      return businessService.getBusinessByUserId(user.id);
    },
    {
      auth: true,
    },
  )
  .get("/:handle", ({ params: { handle } }) => {
    return businessService.getBusinessByHandle(handle);
  })
  .post(
    "",
    ({ user, body }) => {
      return businessService.createBusiness(user.id, body);
    },
    {
      auth: true,
      body: createBusinessSchema,
    },
  );

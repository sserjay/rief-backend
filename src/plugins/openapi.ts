import { Elysia } from "elysia";
import { openapi } from "@elysia/openapi";
import { OpenAPI } from "../lib/auth";

const API_DESCRIPTION = `
Rief is an all-in-one platform that helps service businesses manage their services, create quotations, organise customers and handle bookings in one place.

---

**What Rief offers**
- **Business Management** — Manage business profiles, details and contact information.
- **Service Management** — Create and manage services and pricing.
- **Quotations** — Generate clear, itemised quotes for customers.
- **Bookings** — Turn accepted quotes into confirmed jobs.
- **Customer Management** — Keep customer information and interactions organised.

**Authentication**

Protected endpoints require an authenticated user session. Public endpoints can be accessed without authentication.

---

Explore the endpoints below to discover the capabilities of the Rief API.
`;

export const openApiPlugin = new Elysia({
  name: "openapi-plugin",
}).use(
  openapi({
    documentation: {
      components: await OpenAPI.components,
      paths: await OpenAPI.getPaths(),
      info: {
        title: "Rief API",
        version: "1.0.0",
        description: API_DESCRIPTION,
        contact: {
          name: "Rief Support",
        },
        license: {
          name: "Proprietary",
        },
      },
    },
    path: "/docs",
  }),
);

import { prisma } from "../../lib/prisma";
import type { CreateBusinessInput } from "./schema";

export const businessRepository = {
  findBusinessByHandle: (handle: string) => {
    return prisma.business.findUnique({
      where: { handle },
      select: {
        name: true,
        handle: true,
        description: true,

        businessDetails: {
          select: {
            type: true,
            location: true,
            contactNumber: true,
            contactEmail: true,
          },
        },

        user: {
          select: {
            name: true,
          },
        },
      },
    });
  },

  findBusinessById: (id: string) => {
    return prisma.business.findUnique({
      where: { id },
      include: { businessDetails: true },
    });
  },

  findBusinessByUserId: (userId: string) => {
    return prisma.business.findUnique({
      where: { userId },
      include: { businessDetails: true },
    });
  },

  createBusiness: (userId: string, data: CreateBusinessInput) => {
    return prisma.business.create({
      data: {
        ...data.business,
        user: {
          connect: { id: userId },
        },
        businessDetails: {
          create: data.businessDetails,
        },
      },
      include: {
        businessDetails: true,
      },
    });
  },
};

import { prisma } from "../../lib/prisma";
import { AppError } from "../../plugins/app-error";
import type {
  CreateBusinessInput,
  UpdateBusinessDetailsInput,
  UpdateBusinessInput,
} from "./schema";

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

  updateBusiness: (userId: string, data: UpdateBusinessInput) => {
    return prisma.business.update({
      where: {
        userId,
      },
      data,
    });
  },

  updateBusinessDetails: async (
    userId: string,
    data: UpdateBusinessDetailsInput,
  ) => {
    const details = await prisma.businessDetails.findFirst({
      where: {
        business: { userId },
      },
    });

    if (!details) {
      throw AppError.notFound("Business details not found");
    }

    return prisma.businessDetails.update({
      where: { businessId: details.businessId },
      data,
    });
  },

  deleteBusiness: (userId: string) => {
    return prisma.business.delete({
      where: {
        userId,
      },
    });
  },
};

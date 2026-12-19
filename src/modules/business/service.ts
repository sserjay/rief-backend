import { AppError } from "../../plugins/app-error";
import { businessRepository } from "./repository";
import type { CreateBusinessInput } from "./schema";

export const businessService = {
  getBusinessByUserId: async (userId: string) => {
    const business = await businessRepository.findBusinessByUserId(userId);

    if (!business) {
      throw AppError.notFound("Business not found.");
    }

    return business;
  },

  getBusinessByHandle: async (handle: string) => {
    const business = await businessRepository.findBusinessByHandle(handle);

    if (!business) {
      throw AppError.notFound("Business not found.");
    }

    return business;
  },

  createBusiness: async (userId: string, data: CreateBusinessInput) => {
    const existingBusiness =
      await businessRepository.findBusinessByUserId(userId);

    if (existingBusiness) {
      throw AppError.conflict("You already have a business.");
    }

    const existingHandle = await businessRepository.findBusinessByHandle(
      data.business.handle,
    );

    if (existingHandle) {
      throw AppError.conflict("This business handle is already taken.");
    }

    return businessRepository.createBusiness(userId, data);
  },
};

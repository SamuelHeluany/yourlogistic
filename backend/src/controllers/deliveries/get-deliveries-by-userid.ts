import { Request, Response } from "express";
import { prisma } from "@/database/prisma.js";
import { AppError } from "@/utils/app-error.js";
import { ZodError } from "zod";
import { checkIfIdIsValid } from "@/utils/validation.js";
// get dos deliveries incluindo nome e email

export class GetDeliveriesByUserId {
  async execute(request: Request, response: Response) {
    try {
      const user_id = request.params?.user_id;

      if (!checkIfIdIsValid(user_id)) {
        throw new AppError("Invalid delivery ID.", 400);
      }

      const deliveries = await prisma.delivery.findMany({
        where: {
          userId: user_id,
        },
      });

      if (!deliveries) {
        throw new AppError("User not found.", 404);
      }

      return response.status(200).json(deliveries);
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      if (error instanceof ZodError) {
        throw new AppError(error.issues.map((i) => i.message).join(", "), 400);
      }
      throw new AppError("Server error.", 500);
    }
  }
}

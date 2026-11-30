import { prisma } from "@/database/prisma.js";
import { deliveriesSchema } from "@/schema/deliveries/create-delivery.js";
import { AppError } from "@/utils/app-error.js";
import { Request, Response } from "express";
import { ZodError } from "zod";

export class DeliveriesController {
  async execute(request: Request, response: Response) {
    try {
      const { user_id, description } = deliveriesSchema.parse(request.body);

      const user = await prisma.user.findUnique({
        where: { id: user_id },
      });

      if (!user) {
        throw new AppError("User not found.", 404);
      }

      const createdDelivery = await prisma.delivery.create({
        data: {
          userId: user_id,
          description,
        },
      });

      return response.status(201).json({ createdDelivery });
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

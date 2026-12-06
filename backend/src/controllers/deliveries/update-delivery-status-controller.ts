import { prisma } from "@/database/prisma.js";
import { paramsSchema, statusSchema } from "@/schema/deliveries/delivery-status.js";
import { AppError } from "@/utils/app-error.js";
import { Request, Response } from "express";
import { ZodError } from "zod";

export class DeliveryStatusController {
  async update(request: Request, response: Response) {
    try {
      const { id } = paramsSchema.parse(request.params);
      const { status } = statusSchema.parse(request.body);

      const delivery = await prisma.delivery.findUnique({
        where: {
          id,
        },
      });

      if (!delivery) {
        throw new AppError("Delivery not found", 404);
      }

      if (request.body.status === "delivered" && delivery.status === "processing") {
        throw new AppError(
          `The status can only be changed to shipped. Delivery status: ${delivery.status}`,
          400,
        );
      }

      if (request.body.status === "shipped" && delivery.status === "delivered") {
        throw new AppError(`Order delivered. Delivery status: ${delivery.status}`, 400);
      }

      if (request.body.status === "processing" && delivery.status === "processing") {
        throw new AppError(
          `Your status already processing. Delivery status: ${delivery.status}`,
          400,
        );
      }

      if (
        (request.body.status === "processing" && delivery.status === "shipped") ||
        delivery.status === "delivered"
      ) {
        throw new AppError(
          `Status cant be update to processing. Delivery status: ${delivery.status}`,
          400,
        );
      }

      const updateStatusDelivery = await prisma.delivery.update({
        data: {
          status,
        },
        where: {
          id,
        },
      });
      // Quando mudar o status, registra no log ja a primeira movimentação da entrega
      const createLogDelivery = await prisma.deliveryLog.create({
        data: {
          deliveryId: id,
          description: status,
        },
      });

      return response.status(200).json({ updateStatusDelivery, createLogDelivery });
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

import { prisma } from "@/database/prisma.js";
import { deliveryLogsParamsSchema, deliveryLogsSchema } from "@/schema/delivery-logs.js";
import { AppError } from "@/utils/app-error.js";
import { Request, Response } from "express";
import { ZodError } from "zod";

export class DeliveryLogsController {
  async create(request: Request, response: Response) {
    try {
      const { delivery_id, description } = deliveryLogsSchema.parse(request.body);

      const delivery = await prisma.delivery.findUnique({
        where: {
          id: delivery_id,
        },
      });
      // verifica se o pedido existe
      if (!delivery) {
        throw new AppError("Delivery not found.", 404);
      }

      if (delivery.status === "delivered") {
        throw new AppError("The order has been delivered.", 400);
      }
      // verifica se o pedido ja foi enviado
      if (delivery.status === "processing") {
        throw new AppError("Change delivery status to shipped.", 400);
      }

      await prisma.deliveryLog.create({
        data: {
          deliveryId: delivery_id,
          description,
        },
      });

      return response.status(201).json();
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

  async show(request: Request, response: Response) {
    const { delivery_id } = deliveryLogsParamsSchema.parse(request.params);
    // get no delivery especifico com seu respectivo log
    const delivery = await prisma.delivery.findUnique({
      where: {
        id: delivery_id,
      },
      include: {
        logs: { select: { updatedAt: true, description: true } },
      },
    });
    // verifica se o usuário é um cliente(costumer) e verificar se o ID dele é diferente do ID desse pedido, se sim, retorna erro
    if (request.user?.role === "costumer" && request.user.id !== delivery?.userId) {
      throw new AppError("The user can only view their deliveries.", 401);
    }

    return response.json(delivery);
  }
}

import { prisma } from "@/database/prisma.js";
import { AppError } from "@/utils/app-error.js";
import { checkIfIdIsValid } from "@/utils/validation.js";
import { Request, Response } from "express";

export class DeleteDeliveryController {
  async execute(request: Request, response: Response) {
    const delivery_id = request.params?.delivery_id;

    if (!checkIfIdIsValid(delivery_id)) {
      throw new AppError("Invalid delivery ID.", 400);
    }

    const delivery = await prisma.delivery.findUnique({
      where: { id: delivery_id },
    });

    if (!delivery) {
      throw new AppError("Delivery not found.", 404);
    }

    const deletedDelivery = await prisma.delivery.delete({
      where: { id: delivery_id },
    });

    return response.status(200).json({ deletedDelivery });
  }
}

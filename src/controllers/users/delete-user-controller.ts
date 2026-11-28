import { prisma } from "@/database/prisma.js";
import { AppError } from "@/utils/app-error.js";
import { checkIfIdIsValid, invalidIdResponse } from "@/utils/validation.js";
import { Request, Response } from "express";

export class DeleteUserController {
  async execute(request: Request, response: Response) {
    const user_id = request.params?.userId;

    if (!checkIfIdIsValid(user_id)) {
      return invalidIdResponse();
    }

    const user = await prisma.user.findUnique({
      where: { id: user_id },
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    const deletedUser = await prisma.user.delete({
      where: {
        id: user_id,
      },
    });

    const { password, ...userWithoutPassword } = deletedUser;

    response.status(200).json({ userWithoutPassword });
  }
}

import { prisma } from "@/database/prisma.js";
import { AppError } from "@/utils/app-error.js";
import { checkIfIdIsValid, invalidIdResponse } from "@/utils/validation.js";
import { Request, Response } from "express";
import { ZodError } from "zod";

export class DeleteUserController {
  async execute(request: Request, response: Response) {
    try {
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
    } catch (error) {
      console.error(error);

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

import { prisma } from "@/database/prisma.js";
import { Request, Response } from "express";

export class GetUsersController {
  async execute(request: Request, response: Response) {
    const users = await prisma.user.findMany({
      omit: {
        password: true,
      },
    });

    return response.status(200).json(users);
  }
}

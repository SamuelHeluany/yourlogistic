import { Router } from "express";
import { CreateUserController } from "@/controllers/users/create-user-controller.js";
import { DeleteUserController } from "@/controllers/users/delete-user-controller.js";
import { UpdateUserController } from "@/controllers/users/update-user-controller.js";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated.js";
import { GetUsersController } from "@/controllers/users/get-users-controller.js";
import { verifyUserAuthorization } from "@/middlewares/verify-user-authorization.js";

// Create user
export const usersRoutes = Router();
// passa o CreateUserController
const createUserController = new CreateUserController();
// da um post com o execute do CreateUserController
usersRoutes.post("/", createUserController.execute);

// get users
const getUsersController = new GetUsersController();
usersRoutes.get(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["sale"]),
  getUsersController.execute,
);

// Delete user
const deleteUserController = new DeleteUserController();
usersRoutes.delete("/:userId", ensureAuthenticated, deleteUserController.execute);

// Update user
const updateUserController = new UpdateUserController();
usersRoutes.patch("/:userId", ensureAuthenticated, updateUserController.execute);

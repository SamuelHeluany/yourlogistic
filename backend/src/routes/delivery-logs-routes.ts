import { DeliveryLogsController } from "@/controllers/delivery-log/delivery-logs-controller.js";
import { GetDeliveryLogById } from "@/controllers/delivery-log/get-delivery-logs-by-id.js";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated.js";
import { verifyUserAuthorization } from "@/middlewares/verify-user-authorization.js";
import { Router } from "express";

export const deliveryLogsRoutes = Router();
const deliveryLogsController = new DeliveryLogsController();
const getDelveryLogById = new GetDeliveryLogById();

// aplica a autenticação e autorização direto na rota, sem deixar que seja aplicado a todas as rotas
deliveryLogsRoutes.post(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["sale"]),
  deliveryLogsController.create,
);

deliveryLogsRoutes.get(
  "/:delivery_id/show",
  ensureAuthenticated,
  verifyUserAuthorization(["sale", "costumer"]),
  getDelveryLogById.show,
);

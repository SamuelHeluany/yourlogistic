import z from "zod";

export const createDeliverySchema = z.object({
  user_id: z.uuid({ message: "Cliente obrigatório" }),
  description: z.string().trim().min(1, { message: "Descrição obrigatória" }),
});

export type CreateDeliverySchema = z.infer<typeof createDeliverySchema>;

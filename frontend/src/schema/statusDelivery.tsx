import z from "zod";

export const statusDeliverSchema = z.object({
  status: z.enum(["processing", "shipped", "delivered"], {
    message: "Selecione um status.",
  }),
  description: z.string().trim().min(1, { message: "Descrição obrigatória" }),
});

export type StatusDeliverSchema = z.infer<typeof statusDeliverSchema>;

import z from "zod";

export const loginSchema = z.object({
  email: z.email("Login e/ou senha inválidos.").min(1, "O e-mail é obrigatório"),
  password: z.string().min(6, "Login e/ou senha inválidos."),
});

export type LoginFormData = z.infer<typeof loginSchema>;

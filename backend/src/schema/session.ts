import { z } from "zod";

export const sessionUserSchema = z.object({
  email: z.string().email({ message: "Invalid email or password." }),
  password: z.string().min(6, { message: "Invalid email or password." }),
});

import z from "zod";

export const taskSchema = z.object({
  description: z.string().min(1).max(255),
  startDate: z.date(),
});

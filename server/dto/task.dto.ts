import z from "zod";
import { taskSchema } from "../schemas/task.schema";

export type TaskDto = {
  id: number;
  description: string;
  startDate: Date;
  completionDate: Date | null;
  completionTime: number | null;
};

export type CreateTaskInputDto = z.infer<typeof taskSchema>;

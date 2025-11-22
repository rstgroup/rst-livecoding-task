import { instanceToPlain } from "class-transformer";
import { TaskDto } from "../dto/task.dto";
import { TaskService } from "../services/task.service";

export const listTasks = async (): Promise<TaskDto[]> => {
  const taskService = new TaskService();
  const tasks = await taskService.listTasks();

  return tasks.map((task) => instanceToPlain(task) as TaskDto);
};

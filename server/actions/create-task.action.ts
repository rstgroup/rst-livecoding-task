"use server";

import { instanceToPlain } from "class-transformer";
import { CreateTaskInputDto, TaskDto } from "../dto/task.dto";
import { TaskService } from "../services/task.service";

export const createTask = async (
  data: CreateTaskInputDto
): Promise<TaskDto> => {
  const taskService = new TaskService();

  const task = await taskService.createTask(data);

  return instanceToPlain(task) as TaskDto;
};

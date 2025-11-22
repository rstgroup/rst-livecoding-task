import { TaskEntity } from "../db/entities/task.entity";
import { CreateTaskInputDto } from "../dto/task.dto";
import { BaseService } from "../utils/base-service";

export class TaskService extends BaseService {
  public async createTask(data: CreateTaskInputDto) {
    const manager = await this.getManager();
    const repository = manager.getRepository(TaskEntity);

    const task = repository.create(data);
    await repository.save(task);

    return task;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async completeTask(_taskId: number): Promise<void> {
    // to be implemented
  }

  public async listTasks(): Promise<TaskEntity[]> {
    const manager = await this.getManager();
    const repository = manager.getRepository(TaskEntity);

    return repository.find({ order: { id: "DESC" } });
  }
}

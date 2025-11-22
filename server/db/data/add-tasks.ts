import { CreateTaskInputDto, TaskDto } from "@/server/dto/task.dto";
import { getDatasource } from "../datasource";
import { TaskEntity } from "../entities/task.entity";

(async () => {
  const dataSource = await getDatasource();
  const taskRepository = dataSource.getRepository(TaskEntity);

  const tasks: Partial<TaskDto>[] = [
    {
      description: "Implement user authentication",
      startDate: new Date("2024-01-10"),
    },
    {
      description: "Set up database schema",
      startDate: new Date("2024-01-12"),
    },
    {
      description: "Create RESTful API endpoints",
      startDate: new Date("2024-01-15"),
      completionDate: new Date("2024-01-17"),
      completionTime: 1200,
    },
    {
      description: "Design frontend UI components",
      startDate: new Date("2024-01-18"),
    },
    {
      description: "Integrate third-party services",
      startDate: new Date("2024-01-20"),
    },
  ];

  await taskRepository.save(tasks);
})();

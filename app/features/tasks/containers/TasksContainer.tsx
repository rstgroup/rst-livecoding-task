import { listTasks } from "@/server/queries/list-tasks.query";
import TasksSection from "../components/TasksSection";

export default async function TasksContainer() {
  const tasks = await listTasks();

  return <TasksSection items={tasks} />;
}

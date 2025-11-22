"use client";

import { Button, Card, Modal } from "antd";
import TasksList from "./TasksList";
import { TaskDto } from "@/server/dto/task.dto";
import { useState } from "react";
import TaskForm from "./TaskForm";
import { useRouter } from "next/navigation";

const NEW_TASK_TEMPLATE: Partial<TaskDto> = {
  description: "",
  startDate: new Date(),
};

export default function TasksSection({ items }: { items: TaskDto[] }) {
  const router = useRouter();

  const [selectedTask, setSelectedTask] = useState<Partial<TaskDto> | null>(
    null
  );

  const handleTaskCreated = () => {
    setSelectedTask(null);
    router.refresh();
  };

  const actions = [
    <Button
      key="add-task"
      type="primary"
      onClick={() => setSelectedTask(NEW_TASK_TEMPLATE)}
    >
      Add Task
    </Button>,
  ];

  return (
    <Card title="Tasks" extra={actions}>
      <TasksList items={items} />
      {selectedTask && (
        <Modal
          title={
            selectedTask.id ? `Edit Task #${selectedTask.id}` : "Create Task"
          }
          open={true}
          onCancel={() => setSelectedTask(null)}
          footer={null}
        >
          <TaskForm task={selectedTask} afterSubmit={handleTaskCreated} />
        </Modal>
      )}
    </Card>
  );
}

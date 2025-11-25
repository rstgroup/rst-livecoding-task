"use client";

import { createTask } from "@/server/actions/create-task.action";
import { CreateTaskInputDto, TaskDto } from "@/server/dto/task.dto";
import { Button, DatePicker, Form, Input } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useMemo } from "react";

type Props = {
  task: Partial<TaskDto>;
  afterSubmit: () => void;
};
export default function TaskForm({ task, afterSubmit }: Props) {
  const initialData = useMemo(
    () => ({
      description: task.description || "",
      startDate: dayjs(dayjs(task.startDate).format("YYYY-MM-DD")),
    }),
    [task]
  );

  const handleSubmit = async (data: CreateTaskInputDto) => {
    await createTask(data);

    afterSubmit();
  };

  return (
    <Form
      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={initialData}
      onFinish={handleSubmit}
      autoComplete="off"
    >
      <Form.Item
        label="Description"
        name="description"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Start Date"
        name="startDate"
        rules={[{ required: true }]}
        getValueFromEvent={(value: Dayjs) => {
          // TODO: Implement any logic for manipulating the date value if needed

          return value ? value : null;
        }}
      >
        <DatePicker />
      </Form.Item>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
}

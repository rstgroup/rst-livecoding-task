"use client";

import { TaskDto } from "@/server/dto/task.dto";
import { Button, Flex, List, Typography } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { DATE_FORMAT, DATE_TIME_FORMAT } from "@/utils/lib/constants";
import { numberToTimeString } from "@/utils/time-utils";

type Props = {
  items: TaskDto[];
};

export default function TasksList({ items }: Props) {
  return (
    <List
      itemLayout="horizontal"
      dataSource={items}
      renderItem={(item) => (
        <List.Item>
          <List.Item.Meta
            title={`Task #${item.id}`}
            description={item.description}
          />
          <Flex vertical gap="sm">
            <Typography.Text>
              Starts at {dayjs(item.startDate).format(DATE_TIME_FORMAT)}
            </Typography.Text>
            {item.completionDate && item.completionTime ? (
              <Typography.Text type="success">
                Completed on {dayjs(item.completionDate).format(DATE_FORMAT)} at{" "}
                {numberToTimeString(item.completionTime)}
              </Typography.Text>
            ) : null}
          </Flex>
          <Flex style={{ marginLeft: "2rem" }}>
            {!item.completionDate ? (
              <Button icon={<CheckOutlined />}>Complete</Button>
            ) : null}
          </Flex>
        </List.Item>
      )}
    />
  );
}

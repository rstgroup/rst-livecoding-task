import { Flex } from "antd";
import TasksContainer from "./features/tasks/containers/TasksContainer";
import { CurrentDatetime } from "./components/CurrentDatetime";

export default function Home() {
  return (
    <Flex vertical>
      <CurrentDatetime />
      <TasksContainer />
    </Flex>
  );
}

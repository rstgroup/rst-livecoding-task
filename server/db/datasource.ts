import "reflect-metadata";
import { DataSource } from "typeorm";
import { TaskEntity } from "./entities/task.entity";
import { LogEntity } from "./entities/log.entity";

let datasourceMemo: DataSource | null = null;

export const getDatasource = async (): Promise<DataSource> => {
  if (!datasourceMemo) {
    datasourceMemo = new DataSource({
      type: "sqlite",
      database: "db.sqlite",
      entities: [TaskEntity, LogEntity],
      migrations: [],
      synchronize: true, // autosync is safe for recruitemnt task
      logging: true,
    });
    await datasourceMemo.initialize();
  }

  return datasourceMemo;
};

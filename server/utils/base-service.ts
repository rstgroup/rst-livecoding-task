import { QueryRunner } from "typeorm";
import { getDatasource } from "../db/datasource";

export class BaseService {
  protected async getManager(queryRunner?: QueryRunner) {
    if (queryRunner) {
      return queryRunner.manager;
    }

    const dataSource = await getDatasource();

    return dataSource.manager;
  }
}

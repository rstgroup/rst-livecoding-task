import { LogActionEnum } from "@/server/enums/log-action.enum";
import { LogEntityEnum } from "@/server/enums/log-entity.enum";
import { Column, CreateDateColumn, PrimaryGeneratedColumn } from "typeorm";

export class LogEntity {
  @PrimaryGeneratedColumn()
  public id!: number;

  @Column({ type: "text" })
  public description!: string;

  @Column({ type: "varchar", length: 100 })
  public action!: LogActionEnum;

  @Column({ type: "varchar", length: 100, name: "entity_type" })
  public entityType!: LogEntityEnum;

  @Column({ type: "int", name: "entity_id" })
  public entityId!: number;

  @CreateDateColumn({ name: "created_at" })
  public createdAt!: Date;
}

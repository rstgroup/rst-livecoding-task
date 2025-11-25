import { DateTimeTransformer } from "@/server/utils/datetime-transformer";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("tasks")
export class TaskEntity {
  @PrimaryGeneratedColumn()
  public id!: number;

  @Column({ type: "text" })
  public description!: string;

  @Column({
    type: "datetime",
    name: "start_date",
    transformer: new DateTimeTransformer(),
  })
  public startDate!: Date;

  @Column({
    type: "datetime",
    name: "completion_date",
    nullable: true,
  })
  public completionDate!: Date | null;

  @Column({
    type: "int",
    name: "completion_time",
    nullable: true,
  })
  public completionTime!: number | null;
}

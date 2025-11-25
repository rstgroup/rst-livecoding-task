import { ValueTransformer } from "typeorm";

export class DateTimeTransformer implements ValueTransformer {
  public to(data: Date): Date {
    // TODO: Implement transformation logic (before saving to the database)
    return data;
  }

  public from(data: Date): Date {
    // TODO: Implement transformation logic (after retrieving from the database)
    return data;
  }
}

import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/singlestore-core/index";

export const todo_table = pgTable("todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  todo: text().notNull(),
  ceartedAt: timestamp('create_at').defaultNow(),
  updateAt: timestamp('update_at').$onUpdate(() => new Date()),
});

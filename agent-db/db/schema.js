import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const todosTable = pgTable("todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  todo: text().notNull(),
  ceartedAt: timestamp('create_at').defaultNow(),
  updateAt: timestamp('update_at').$onUpdate(() => new Date()),
});

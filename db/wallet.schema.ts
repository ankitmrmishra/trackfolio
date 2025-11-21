import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { user } from "./user.schema";

export const walletTable = pgTable("wallets", {
  id: text("id").primaryKey(),
  walletaddres: text("wallet").notNull(),
  blockchain: text("blockchain"),
  provider: text("provider"),
  createdAt: timestamp("created_at").defaultNow(),
  userId: text("user_id")
    .references(() => user.id, { onDelete: "cascade" })
    .notNull(),
});

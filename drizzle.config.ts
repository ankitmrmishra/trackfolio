import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { walletTable } from "./db/wallet.schema";

export default defineConfig({
  out: "./drizzle",
  schema: ["./db/user.schema.ts", "./db/wallet.schema.ts"],
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

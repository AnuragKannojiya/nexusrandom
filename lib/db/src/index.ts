import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,                       // max connections in the pool
  connectionTimeoutMillis: 5000, // fail fast if DB is unreachable (5s)
  idleTimeoutMillis: 30000,      // release idle connections after 30s
  allowExitOnIdle: true,         // let Node exit if all connections are idle
});
export const db = drizzle(pool, { schema });

export * from "./schema";

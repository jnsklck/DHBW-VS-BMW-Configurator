// Nuxt server composable for Drizzle (PostgreSQL)
// This mirrors your requested `useDrizzle()` pattern, adapted to Node-Postgres.

import pg from 'pg'
import {drizzle} from 'drizzle-orm/node-postgres'
// Import your typed schema (model, engine, relations, etc.)
import * as schema from '../db/schema'

// Re-export common helpers to use directly in queries
export {sql, eq, and, or} from 'drizzle-orm'

// Convenient alias to reference tables as `tables.engine`, `tables.model`, ...
export const tables = schema

// Keep a single Pool instance during server lifetime
let pool: pg.Pool | null = null

/**
 * Server-only composable that returns a Drizzle DB instance configured
 * with the Node Postgres pool and your schema.
 *
 * Because this file lives under `server/utils/`, Nuxt auto-imports its
 * exports in server routes/handlers. You can call `useDrizzle()` and
 * `tables` in `server/api/*.ts` without explicit imports.
 */
export function useDrizzle() {
    if (!pool) {
        // Ensure you have DATABASE_URL in your .env
        // e.g. postgres://user:pass@localhost:5432/your_db
        pool = new pg.Pool({
            connectionString: process.env.DATABASE_URL,
        })
    }
    return drizzle(pool, {schema})
}

// Example useful inferred types from your schema
export type Model = typeof schema.model.$inferSelect
export type Engine = typeof schema.engine.$inferSelect

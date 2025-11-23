// GET /api/engines
// Returns all engine rows from the database using Drizzle ORM

import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async () => {
    const db = useDrizzle()

    // Select all columns from the engine table
    const engines = await db.select().from(tables.engine)

    return engines
})

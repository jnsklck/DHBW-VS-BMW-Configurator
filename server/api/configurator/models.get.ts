// GET /api/configurator/models
// Returns all model rows from the database using Drizzle ORM

import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async () => {
    const db = useDrizzle()

    // Select all columns from the model table
    const models = await db.select().from(tables.model)

    return models
})

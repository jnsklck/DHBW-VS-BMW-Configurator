import {createError, getQuery} from 'h3'
import {eq} from 'drizzle-orm'
import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async (event) => {
    const db = useDrizzle()
    const {modelId} = getQuery(event)

    if (!modelId || typeof modelId !== 'string') {
        throw createError({statusCode: 400, statusMessage: 'Invalid Model ID'})
    }

    const rows = await db.select().from(tables.model).where(eq(tables.model.modelId, modelId))
    if (rows.length === 0) {
        throw createError({statusCode: 404, statusMessage: 'Model not found'})
    }
    return rows[0]
})
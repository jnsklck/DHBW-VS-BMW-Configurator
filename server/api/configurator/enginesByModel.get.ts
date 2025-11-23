import {createError, getQuery} from 'h3'
import {eq} from 'drizzle-orm'
import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async (event) => {
    const db = useDrizzle()
    const {modelId} = getQuery(event)

    if (!modelId || typeof modelId !== 'string') {
        throw createError({statusCode: 400, statusMessage: 'Invalid Model ID'})
    }

    return db.select().from(tables.engine).where(eq(tables.engine.modelId, modelId))
})

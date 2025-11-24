import {createError, getQuery} from 'h3'
import {eq, sql, tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async (event) => {
    const db = useDrizzle()
    const {modelId} = getQuery(event)

    if (!modelId || typeof modelId !== 'string') {
        throw createError({statusCode: 400, statusMessage: 'Invalid Model ID'})
    }

    // Order engines by priority for nicer carousel defaults:
    // 1) Standard engine, 2) Electric, 3) Hybrid, 4) Diesel, 5) Benzin, 6) Others
    const rows = await db
        .select()
        .from(tables.engine)
        .where(eq(tables.engine.modelId, modelId))
        .orderBy(
            sql`CASE
              WHEN ${tables.engine.isStandard} THEN 0
              WHEN ${tables.engine.isElectric} THEN 1
              WHEN ${tables.engine.isHybrid} THEN 2
              WHEN ${tables.engine.fuelType} = 'Diesel' THEN 3
              WHEN ${tables.engine.fuelType} = 'Benzin' THEN 4
              ELSE 5
            END`,
            tables.engine.engineName,
        )

    // Add derived display fields expected by the frontend cards
    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
    const result = rows.map((r) => ({
        ...r,
        priceDisplay: typeof r.price === 'number' ? formatter.format(r.price) : '',
    }))

    return result
})

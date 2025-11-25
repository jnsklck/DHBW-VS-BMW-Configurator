import {createError, getQuery} from 'h3'
import {eq, sql, tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async (event) => {
    const db = useDrizzle()
    const {modelId} = getQuery(event)

    if (!modelId || typeof modelId !== 'string') {
        throw createError({statusCode: 400, statusMessage: 'Invalid Model ID'})
    }

    const rows = await db
        .select({
            rimId: tables.wheelRims.wheelRimId,
            rimName: tables.wheelRims.wheelRimName,
            rimDiameter: tables.wheelRims.rimDiameter,
            price: tables.wheelRims.price,
            isStandard: tables.model_rim.is_standard,
        })
        .from(tables.model_rim)
        .innerJoin(
            tables.wheelRims,
            eq(tables.model_rim.wheelRimId, tables.wheelRims.wheelRimId),
        )
        .where(eq(tables.model_rim.modelId, modelId))
        .orderBy(
            // Standard first
            sql`CASE WHEN
            ${tables.model_rim.is_standard}
            THEN
            0
            ELSE
            1
            END`,
            // Larger diameter first
            sql`${tables.wheelRims.rimDiameter} DESC`,
            // Then by name for stable ordering
            tables.wheelRims.wheelRimName,
        )

    // Add derived display fields (price formatting) expected by the frontend cards
    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
    const result = rows.map((r) => ({
        ...r,
        priceDisplay: typeof r.price === 'number' ? formatter.format(r.price) : '',
    }))

    return result
})

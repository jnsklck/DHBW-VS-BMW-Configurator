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
            colorId: tables.color.colorId,
            colorName: tables.color.colorName,
            colorType: tables.color.colorType,
            price: tables.color.price,
            color_image_filepath: tables.color.color_image_filepath,
            isStandard: tables.modelColor.is_standard,
        })
        .from(tables.modelColor)
        .innerJoin(tables.color, eq(tables.modelColor.colorId, tables.color.colorId))
        .where(eq(tables.modelColor.modelId, modelId))
        .orderBy(
            // Standard colors first
            sql`CASE WHEN
            ${tables.modelColor.is_standard}
            THEN
            0
            ELSE
            1
            END`,
            // 'uni' before 'metallic', then others
            sql`CASE
            WHEN
            ${tables.color.colorType}
            =
            'uni'
            THEN
            0
            WHEN
            ${tables.color.colorType}
            =
            'metallic'
            THEN
            1
            ELSE
            2
            END`,
            // Then by name for stable ordering
            tables.color.colorName,
        )

    // Add derived display fields (price formatting) expected by the frontend cards
    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
    const result = rows.map((r) => ({
        ...r,
        priceDisplay: typeof r.price === 'number' ? formatter.format(r.price) : '',
    }))

    return result
})

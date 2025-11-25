import {createError, getQuery} from 'h3'
import {eq, sql, tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async (event) => {
    const db = useDrizzle()
    const {modelId} = getQuery(event)

    if (!modelId || typeof modelId !== 'string') {
        throw createError({statusCode: 400, statusMessage: 'Invalid Model ID'})
    }

    // Order interieurs for nicer carousel defaults:
    // 1) Standard first
    // 2) By interieur type priority: Contemporary, BMW M, BMW Individual, Lederoptik, Stoff, then others
    // 3) Then by name for stable ordering
    const rows = await db
        .select()
        .from(tables.interieur)
        .where(eq(tables.interieur.modelId, modelId))
        .orderBy(
            // Standard first
            sql`CASE WHEN
            ${tables.interieur.isStandard}
            THEN
            0
            ELSE
            1
            END`,
            // Then by interieur type priority
            sql`CASE
            WHEN
            ${tables.interieur.interieurType}
            =
            'Contemporary'
            THEN
            0
            WHEN
            ${tables.interieur.interieurType}
            =
            'BMW M'
            THEN
            1
            WHEN
            ${tables.interieur.interieurType}
            =
            'BMW Individual'
            THEN
            2
            WHEN
            ${tables.interieur.interieurType}
            =
            'Lederoptik'
            THEN
            3
            WHEN
            ${tables.interieur.interieurType}
            =
            'Stoff'
            THEN
            4
            ELSE
            5
            END`,
            // Then by name for stable ordering
            tables.interieur.interieurName,
        )

    // Add derived display fields expected by the frontend cards
    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
    const result = rows.map((r) => ({
        ...r,
        priceDisplay: typeof r.price === 'number' ? formatter.format(r.price) : '',
    }))

    return result
})

import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async () => {
    const db = useDrizzle()

    const rows = await db
        .select({
            accessoryId: tables.accessory.accessoryId,
            accessoryName: tables.accessory.accessoryName,
            accessoryDescription: tables.accessory.accessoryDescription,
            price: tables.accessory.price,
        })
        .from(tables.accessory)

    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})

    return rows.map(r => ({
        accessoryId: r.accessoryId,
        accessoryName: r.accessoryName,
        accessoryDescription: r.accessoryDescription,
        price: typeof r.price === 'number' ? r.price : undefined,
        priceDisplay: typeof r.price === 'number' ? formatter.format(r.price) : '',
    }))
})
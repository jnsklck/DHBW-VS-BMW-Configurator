import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async () => {
    const db = useDrizzle()

    // Fetch only options flagged as Driver Assistance
    const rows = await db
        .select({
            optionId: tables.equipment_options.optionId,
            optionName: tables.equipment_options.optionName,
            optionDescription: tables.equipment_options.optionDescription,
            price: tables.equipment_options.price,
            isDriverAssistance: tables.equipment_options.isDriverAssistance,
        })
        .from(tables.equipment_options)

    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})

    // Filter server-side to ensure only DA options are returned
    const result = rows
        .filter(r => !!r.isDriverAssistance)
        .map(r => ({
            optionId: r.optionId,
            optionName: r.optionName,
            optionDescription: r.optionDescription,
            isDriverAssistance: r.isDriverAssistance,
            price: typeof r.price === 'number' ? r.price : undefined,
            priceDisplay: typeof r.price === 'number' ? formatter.format(r.price) : '',
        }))

    return result
})

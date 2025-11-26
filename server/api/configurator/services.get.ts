import {tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async () => {
    const db = useDrizzle()

    const rows = await db
        .select({
            serviceId: tables.service.serviceId,
            serviceName: tables.service.serviceName,
            serviceDescription: tables.service.serviceDescription,
            price: tables.service.price,
        })
        .from(tables.service)

    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})

    return rows.map(r => ({
        serviceId: r.serviceId,
        serviceName: r.serviceName,
        serviceDescription: r.serviceDescription ?? '',
        // If price is null/undefined, show special text; otherwise format in EUR
        priceDisplay: r.price == null ? 'Preis auf Anfrage' : formatter.format(r.price),
    }))
})

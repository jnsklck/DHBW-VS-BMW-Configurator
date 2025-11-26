import {eq, tables, useDrizzle} from '~~/server/utils/drizzle'

export default defineEventHandler(async () => {
    const db = useDrizzle()

    // Fetch all packages with their options (if any). Packages are universal for all models.
    const rows = await db
        .select({
            packageId: tables.equipment_packages.packageId,
            packageName: tables.equipment_packages.packageName,
            packageDescription: tables.equipment_packages.packageDescription,

            optionId: tables.equipment_options.optionId,
            optionName: tables.equipment_options.optionName,
            optionDescription: tables.equipment_options.optionDescription,
            optionPrice: tables.equipment_options.price,
            isDriverAssistance: tables.equipment_options.isDriverAssistance,
        })
        .from(tables.equipment_packages)
        .leftJoin(
            tables.package_contents,
            eq(tables.package_contents.packageId, tables.equipment_packages.packageId),
        )
        .leftJoin(
            tables.equipment_options,
            eq(tables.equipment_options.optionId, tables.package_contents.optionId),
        )

    // Group options per package
    type Row = typeof rows[number]
    const byPkg = new Map<string, {
        packageId: string,
        packageName: string,
        packageDescription: string,
        options: Array<{
            optionId: string,
            optionName: string,
            optionDescription: string,
            price?: number,
            isDriverAssistance?: boolean,
        }>,
        priceTotal?: number,
        priceDisplay?: string,
    }>()

    for (const r of rows as Row[]) {
        if (!byPkg.has(r.packageId)) {
            byPkg.set(r.packageId, {
                packageId: r.packageId,
                packageName: r.packageName,
                packageDescription: r.packageDescription,
                options: [],
                priceTotal: 0,
            })
        }
        const pkg = byPkg.get(r.packageId)!
        if (r.optionId) {
            pkg.options.push({
                optionId: r.optionId,
                optionName: r.optionName,
                optionDescription: r.optionDescription,
                price: typeof r.optionPrice === 'number' ? r.optionPrice : undefined,
                isDriverAssistance: r.isDriverAssistance ?? undefined,
            })
            if (typeof r.optionPrice === 'number') {
                pkg.priceTotal = (pkg.priceTotal || 0) + r.optionPrice
            }
        }
    }

    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
    const result = Array.from(byPkg.values()).map(p => ({
        ...p,
        priceDisplay: typeof p.priceTotal === 'number' && p.priceTotal > 0 ? formatter.format(p.priceTotal) : '',
    }))

    return result
})

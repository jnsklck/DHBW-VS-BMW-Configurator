// Global configurator selection state using Nuxt useState
// Keeps track of per-model selections per section and provides
// helpers for the currently selected engine and its data.

export type SectionKey = string

export interface EngineData {
    engineId: string
    modelId: string
    engineName: string | null
    fuelType?: string
    isElectric?: boolean | null
    isHybrid?: boolean | null
    isStandard?: boolean | null
    powerKw?: number
    topSpeedKph?: number
    timeTo100kph?: number | string | null
    electricRangeKm?: number
    price?: number
    priceDisplay?: string
    co2EmissionsGKm: number
    wltpConsumptionLiters?: number | string | null
    wltpConsumptionKwh?: number | string | null
}

type SelectionMap = Record<string /* modelId */, Record<SectionKey, Set<string /* id */>>>
type PriceMap = Record<string /* modelId */, Record<SectionKey, Record<string /* id */, number /* price */>>>
type IncludedAssistMap = Record<string /* modelId */, Set<string /* optionId */>>

export function useConfiguratorSelection() {
    // Central selection storage
    const selections = useState<SelectionMap>('cfg:selections', () => ({}))
    // Price registry per model/section/id
    const prices = useState<PriceMap>('cfg:prices', () => ({}))
    // Assistance options that are included via selected package (per model)
    const includedAssistanceByModel = useState<IncludedAssistMap>('cfg:includedAssist', () => ({}))

    // Selected engine id per model
    const selectedEngineId = useState<Record<string, string | null>>(
        'cfg:selectedEngineId',
        () => ({})
    )

    // Selected engine object per model for quick access in header/overview
    const selectedEngineData = useState<Record<string, EngineData | null>>(
        'cfg:selectedEngineData',
        () => ({})
    )

    function ensure(modelId: string) {
        if (!selections.value[modelId]) selections.value[modelId] = {}
        return selections.value[modelId]
    }

    function ensureSection(modelId: string, section: SectionKey) {
        const byModel = ensure(modelId)
        if (!byModel[section]) byModel[section] = new Set<string>()
        return byModel[section]
    }

    // Multiple select toggle
    function setSelected(modelId: string, section: SectionKey, id: string, on: boolean) {
        const set = ensureSection(modelId, section)
        if (on) set.add(id)
        else set.delete(id)
    }

    // Single select (replaces others)
    function setSingleSelected(modelId: string, section: SectionKey, id: string | null) {
        const set = ensureSection(modelId, section)
        set.clear()
        if (id) set.add(id)
    }

    function getSectionSelection(modelId: string, section: SectionKey): string[] {
        const set = selections.value[modelId]?.[section]
        return set ? Array.from(set) : []
    }

    // --- Included assistance (package-provided) helpers ---
    function setIncludedAssistance(modelId: string, ids: string[]) {
        // Replace the set for the given modelId
        includedAssistanceByModel.value[modelId] = new Set(ids)
        // Also prune these ids from user-chosen assistance selection to avoid confusion
        const assistSet = selections.value[modelId]?.['assistance']
        if (assistSet && assistSet.size) {
            let changed = false
            for (const id of ids) {
                if (assistSet.has(id)) {
                    assistSet.delete(id)
                    changed = true
                }
            }
            // No need to emit since we mutate reactive Set within state; Vue will notice size change
            if (changed) {
                // noop: mutation done above
            }
        }
    }

    function getIncludedAssistance(modelId: string): string[] {
        const set = includedAssistanceByModel.value[modelId]
        return set ? Array.from(set) : []
    }

    function isAssistanceIncluded(modelId: string, id: string): boolean {
        return !!includedAssistanceByModel.value[modelId]?.has(id)
    }

    // --- Prices helpers ---
    function ensurePriceSection(modelId: string, section: SectionKey) {
        if (!prices.value[modelId]) prices.value[modelId] = {}
        if (!prices.value[modelId][section]) prices.value[modelId][section] = {}
        return prices.value[modelId][section]
    }

    function setItemPrice(modelId: string, section: SectionKey, id: string, price: number | null | undefined) {
        const sec = ensurePriceSection(modelId, section)
        const n = typeof price === 'number' && Number.isFinite(price) ? price : 0
        sec[id] = n
    }

    function registerSectionPrices(modelId: string, section: SectionKey, entries: Array<{
        id: string,
        price?: number | null
    }>) {
        const sec = ensurePriceSection(modelId, section)
        for (const e of entries) {
            const n = typeof e.price === 'number' && Number.isFinite(e.price) ? e.price as number : 0
            sec[e.id] = n
        }
    }

    function getItemPrice(modelId: string, section: SectionKey, id: string): number {
        return prices.value[modelId]?.[section]?.[id] ?? 0
    }

    function getTotalPriceNumeric(modelId: string): number {
        const byModel = selections.value[modelId]
        if (!byModel) return 0
        let total = 0
        const includedAssist = includedAssistanceByModel.value[modelId] || new Set<string>()
        for (const [section, set] of Object.entries(byModel)) {
            for (const id of set) {
                // Skip assistance items that are already included in the selected package
                if (section === 'assistance' && includedAssist.has(id)) continue
                total += getItemPrice(modelId, section as SectionKey, id)
            }
        }
        return total
    }

    function getLeasingRateDisplay(modelId: string, months: number): string {
        const totalPrice = getTotalPriceNumeric(modelId)
        const monthlyRate = totalPrice / months
        return formatCurrencyEUR(monthlyRate)
    }

    function getTotalPriceDisplay(modelId: string): string {
        const n = getTotalPriceNumeric(modelId)
        return formatCurrencyEUR(n)
    }

    function formatCurrencyEUR(n: number) {
        const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'})
        if (Number.isFinite(n) && n > 0) return formatter.format(n)
        return '- €'
    }

    // Engine-specific helpers
    function setSelectedEngine(modelId: string, engine: EngineData | null) {
        selectedEngineId.value[modelId] = engine?.engineId ?? null
        selectedEngineData.value[modelId] = engine
        setSingleSelected(modelId, 'engine', engine?.engineId ?? null)
        // Register/refresh engine price if available
        if (engine?.engineId) {
            setItemPrice(modelId, 'engine', engine.engineId, engine.price)
        }
    }

    function getSelectedEngine(modelId: string): EngineData | null {
        return selectedEngineData.value[modelId] ?? null
    }

    return {
        selections,
        prices,
        includedAssistanceByModel,
        selectedEngineId,
        selectedEngineData,
        setSelected,
        setSingleSelected,
        getSectionSelection,
        setIncludedAssistance,
        getIncludedAssistance,
        isAssistanceIncluded,
        setItemPrice,
        registerSectionPrices,
        getItemPrice,
        getTotalPriceNumeric,
        getTotalPriceDisplay,
        setSelectedEngine,
        getSelectedEngine,
        getLeasingRateDisplay,
        formatCurrencyEUR,
    }
}

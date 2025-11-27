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
    priceDisplay?: string
    co2EmissionsGKm: number
    wltpConsumptionLiters?: number | string | null
    wltpConsumptionKwh?: number | string | null
}

type SelectionMap = Record<string /* modelId */, Record<SectionKey, Set<string /* id */>>>

export function useConfiguratorSelection() {
    // Central selection storage
    const selections = useState<SelectionMap>('cfg:selections', () => ({}))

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

    // Engine-specific helpers
    function setSelectedEngine(modelId: string, engine: EngineData | null) {
        selectedEngineId.value[modelId] = engine?.engineId ?? null
        selectedEngineData.value[modelId] = engine
        // Keep generic section map in sync (section key: 'engine')
        setSingleSelected(modelId, 'engine', engine?.engineId ?? null)
    }

    function getSelectedEngine(modelId: string): EngineData | null {
        return selectedEngineData.value[modelId] ?? null
    }

    return {
        selections,
        selectedEngineId,
        selectedEngineData,
        setSelected,
        setSingleSelected,
        getSectionSelection,
        setSelectedEngine,
        getSelectedEngine,
    }
}

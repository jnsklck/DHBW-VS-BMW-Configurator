import {$fetch} from 'ofetch'
import {useState} from 'nuxt/app'
import {useConfiguratorSelection} from './useConfiguratorSelection'

interface Color {
    colorId: string
    isStandard?: boolean | null
    price?: number
}

interface Rim {
    rimId: string
    isStandard?: boolean | null
    price?: number
}

// Idempotent initializer for configurator defaults
export async function setInitialValues(modelId: string) {
    if (!modelId) return

    const sel = useConfiguratorSelection()
    const booted = useState<Set<string>>('cfg:booted', () => new Set())
    if (booted.value.has(modelId)) return

    const hasColor = sel.getSectionSelection(modelId, 'color').length > 0
    const hasRims = sel.getSectionSelection(modelId, 'rims').length > 0

    if (hasColor && hasRims) {
        booted.value.add(modelId)
        return
    }

    const [colorsRes, rimsRes] = await Promise.allSettled([
        $fetch<Color[]>('/api/configurator/colorByModel', {params: {modelId}}),
        $fetch<Rim[]>('/api/configurator/rimsByModel', {params: {modelId}}),
    ])

    if (!hasColor && colorsRes.status === 'fulfilled') {
        const arr = colorsRes.value || []
        const std = arr.find(c => c.isStandard) ?? arr[0]
        if (std) {
            sel.setSingleSelected(modelId, 'color', std.colorId)
            // Optional: register prices for totals
            sel.registerSectionPrices(modelId, 'color', arr.map(c => ({id: c.colorId, price: c.price})))
        }
    }

    if (!hasRims && rimsRes.status === 'fulfilled') {
        const arr = rimsRes.value || []
        const std = arr.find(r => r.isStandard) ?? arr[0]
        if (std) {
            sel.setSingleSelected(modelId, 'rims', std.rimId)
            sel.registerSectionPrices(modelId, 'rims', arr.map(r => ({id: r.rimId, price: r.price})))
        }
    }

    booted.value.add(modelId)
}

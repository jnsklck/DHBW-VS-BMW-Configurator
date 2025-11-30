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

export async function setInitialValues(modelId: string) {
    const sel = useConfiguratorSelection()
    const hasColor = sel.getSectionSelection(modelId, 'color').length > 0
    const hasRims = sel.getSectionSelection(modelId, 'rims').length > 0

    const alreadySetModels = useState<Set<string>>('cfg:alreadySetModels', () => new Set())

    if (!modelId || alreadySetModels.value.has(modelId)) {
        return
    } else if (hasColor && hasRims) {
        alreadySetModels.value.add(modelId)
        return
    }


    const [colorsRes, rimsRes] = await Promise.allSettled([
        $fetch<Color[]>('/api/configurator/colorByModel', {params: {modelId}}),
        $fetch<Rim[]>('/api/configurator/rimsByModel', {params: {modelId}}),
    ])

    if (!hasColor && colorsRes.status === 'fulfilled') {
        const std = colorsRes.value.find(c => c.isStandard) ?? colorsRes.value[0]
        if (std) {
            sel.setSingleSelected(modelId, 'color', std.colorId)
            // Optional: register prices for totals
            sel.registerSectionPrices(modelId, 'color', colorsRes.value.map(c => ({id: c.colorId, price: c.price})))
        }
    }

    if (!hasRims && rimsRes.status === 'fulfilled') {
        const std = rimsRes.value.find(r => r.isStandard) ?? rimsRes.value[0]
        if (std) {
            sel.setSingleSelected(modelId, 'rims', std.rimId)
            sel.registerSectionPrices(modelId, 'rims', rimsRes.value.map(r => ({id: r.rimId, price: r.price})))
        }
    }

    alreadySetModels.value.add(modelId)
}

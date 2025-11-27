<template>
  <CfgCarouselShell :item-basis-class="'basis-[85%]'" :items="packages" headline="Pakete">
    <template #item="{ item }">
      <cfg-card
          :checked="selectedPackageId === item.packageId"
          :headline="item.packageName"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onCardChecked(item.packageId, $event)"
      >
        <div class="space-y-3">
          <CfgCardBodyImageDescription
              :description="item.packageDescription"
              :image-alt="item.packageName"
              :image-src="imageSrcFor(item)"
          />
          <ul class="list-disc pl-5 space-y-1">
            <li v-for="opt in item.options" :key="opt.optionId" class="text-sm">
              <span>{{ opt.optionName }}</span>
              <span
                  v-if="opt.isDriverAssistance"
                  class="ml-2 text-[11px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 align-middle">Assistenz</span>
            </li>
          </ul>
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <div v-if="pending" class="text-sm text-grey-400">Lade Pakete…</div>
  <div v-if="error" class="text-sm text-red-600">{{ error.message || 'Fehler beim Laden' }}</div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyImageDescription from '~/components/configurator/bodies/cfg-card-body-imageDescription.vue'
import {useConfiguratorSelection} from '~/composables/useConfiguratorSelection'

interface PackageOption {
  optionId: string
  optionName: string
  optionDescription?: string
  price?: number
  isDriverAssistance?: boolean
}

interface EquipPackage {
  packageId: string
  packageName: string
  packageDescription: string
  priceTotal?: number
  priceDisplay?: string
  options: PackageOption[]
}

// Accept modelId so we can register prices and sync selection to the global store
const props = defineProps<{ modelId: string }>()

// Packages are the same for all models per requirement; no modelId needed for fetch
const {data, pending, error} = await useFetch<EquipPackage[]>(
    '/api/configurator/packages',
    {key: 'packages:all'}
)

const packages = computed(() => data.value ?? [])

// v-model:selectedPackageId so parent could bind if needed
const selectedPackageId = defineModel<string | null>('selectedPackageId', {default: null})

// Persist selection across remounts of the configurator
const selectedPackageState = useState<string | null>(
    'cfg:selectedPackage',
    () => null,
)
const defaultInitDone = useState<boolean>(
    'cfg:packageInit',
    () => false,
)
// One-time hydration on mount: restore from persisted state if nothing is selected yet.
// This preserves user ability to clear selection because the persisted state is set to null
// when the user deselects, so remount won't re-apply anything.
onMounted(() => {
  if (selectedPackageId.value == null && selectedPackageState.value != null) {
    selectedPackageId.value = selectedPackageState.value
  }
})

watch(selectedPackageId, (val) => {
  selectedPackageState.value = val
})

// Register package prices and sync selection for total price calculation
const sel = useConfiguratorSelection()

watch(packages, (arr) => {
  const entries = (arr || []).map(p => ({id: p.packageId, price: p.priceTotal ?? 0}))
  sel.registerSectionPrices(props.modelId, 'packages', entries)
}, {immediate: true})

watch(selectedPackageId, (val) => {
  sel.setSingleSelected(props.modelId, 'packages', val)
}, {immediate: true})

// Compute which assistance options are included by the currently selected package
const includedAssistFromSelected = computed<string[]>(() => {
  const list = packages.value || []
  const selPkg = list.find(p => p.packageId === selectedPackageId.value)
  if (!selPkg) return []
  return (selPkg.options || [])
      .filter(o => !!o.isDriverAssistance)
      .map(o => o.optionId)
})

// Keep the global included assistance set in sync with the selected package
watch([selectedPackageId, includedAssistFromSelected], () => {
  const ids = selectedPackageId.value ? includedAssistFromSelected.value : []
  sel.setIncludedAssistance(props.modelId, ids)
}, {immediate: true})

// Pick the first package by default on initial load
watch(packages, (arr) => {
  if (!arr || arr.length === 0) return
  if (defaultInitDone.value) return

  if (selectedPackageId.value != null) {
    defaultInitDone.value = true
    selectedPackageState.value = selectedPackageId.value
    return
  }
  // Do not select any package by default; leave selection null on initial load
  // Persisted selection (if any) is handled above via selectedPackageId
  defaultInitDone.value = true
}, {immediate: true})

function onCardChecked(packageId: string, isChecked: boolean) {
  if (isChecked) {
    selectedPackageId.value = packageId
  } else if (selectedPackageId.value === packageId) {
    selectedPackageId.value = null
  }
}

function imageSrcFor(p: EquipPackage) {
  const file = encodeURIComponent(p.packageId) + '.webp'
  return `/img/cfg-packages/${file}`
}
</script>

<style scoped></style>

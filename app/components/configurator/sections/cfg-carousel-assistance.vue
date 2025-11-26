<template>
  <!-- Render one card per assistance option in the carousel -->
  <CfgCarouselShell
      v-if="!pendingOpts && !errorOpts"
      :item-basis-class="'basis-[85%]'"
      :items="options"
      headline="Fahrassistenz">
    <template #item="{ item }">
      <cfg-card
          :checked="isSelected(item.optionId) || isLocked(item.optionId)"
          :dimmed="isLocked(item.optionId)"
          :disabled="isLocked(item.optionId)"
          :headline="item.optionName"
          :price="item.priceDisplay || ''"
          :selectable="true"
          button-text="Details anzeigen"
          @update:checked="onToggle(item.optionId, $event)"
      >
        <div class="space-y-2">
          <span v-if="isLocked(item.optionId)" class="text-[11px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">Im Paket enthalten</span>
          <CfgCardBodyImageDescription
              :description="item.optionDescription || ''"
              :image-alt="item.optionName"
              :image-src="imageSrcFor(item)"
          />
        </div>
      </cfg-card>
    </template>
  </CfgCarouselShell>

  <!-- Loading / Error states -->
  <div v-if="pendingOpts" class="text-sm text-gray-500">Lade Assistenzsysteme…</div>
  <div v-else-if="errorOpts" class="text-sm text-red-600">{{ errorOpts.message || 'Fehler beim Laden' }}</div>

  <div v-if="errorPkgs" class="mt-2 text-xs text-amber-700">Hinweis: Paketdaten konnten nicht geladen werden.
    Paket-Auswahl wird ignoriert.
  </div>
</template>

<script lang="ts" setup>
import CfgCarouselShell from '~/components/configurator/cfg-carousel-shell.vue'
import CfgCard from '~/components/configurator/cfg-card.vue'
import CfgCardBodyImageDescription from '~/components/configurator/bodies/cfg-card-body-imageDescription.vue'

interface DriverAssistOption {
  optionId: string
  optionName: string
  optionDescription?: string
  priceDisplay?: string
  isDriverAssistance?: boolean
}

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

// Fetch only the driver assistance options
const {data: optionsData, pending: pendingOpts, error: errorOpts} = await useFetch<DriverAssistOption[]>(
    '/api/configurator/driverAssistanceOptions',
    {key: 'driver-assistance:all'}
)

const options = computed(() => optionsData.value ?? [])

// Read currently selected package (persisted in packages carousel)
const selectedPackageIdState = useState<string | null>('cfg:selectedPackage', () => null)

// Get packages to derive which assistance options come from the selected package
const {data: pkgsData, error: errorPkgs} = await useFetch<EquipPackage[]>(
    '/api/configurator/packages',
    {key: 'packages:all'}
)

const lockedOptionIds = computed<Set<string>>(() => {
  const pkgs = pkgsData.value || []
  const sel = selectedPackageIdState.value
  if (!sel) return new Set<string>()
  const pkg = pkgs.find(p => p.packageId === sel)
  if (!pkg) return new Set<string>()
  const ids = pkg.options
      .filter(o => !!o.isDriverAssistance)
      .map(o => o.optionId)
  return new Set(ids)
})

// Multi-selection state for assistance options (persisted across remounts)
const selectedAssistIds = useState<string[]>('cfg:selectedAssistOptions', () => [])

// Track which assistance IDs were auto-added due to a selected package
const autoAddedAssistIds = useState<string[]>('cfg:autoAddedAssistOptions', () => [])
// Keep previous locked set snapshot to detect removals
const prevLockedIds = ref<Set<string>>(new Set())

// Sync selection with locked options:
// - Add newly locked items and remember them as auto-added (only if not already selected by the user).
// - Remove items that became unlocked only if we auto-added them previously.
watch(lockedOptionIds, (current) => {
  const prev = prevLockedIds.value
  const selectedSet = new Set(selectedAssistIds.value)
  const autoSet = new Set(autoAddedAssistIds.value)
  let selectionChanged = false
  let autoChanged = false

  // Newly locked -> ensure selected; mark auto-added if it wasn't selected before
  for (const id of current) {
    if (!prev.has(id)) {
      if (!selectedSet.has(id)) {
        selectedSet.add(id)
        selectionChanged = true
        autoSet.add(id)
        autoChanged = true
      }
    }
  }

  // No longer locked -> remove only if we auto-added it
  for (const id of prev) {
    if (!current.has(id) && autoSet.has(id)) {
      if (selectedSet.has(id)) {
        selectedSet.delete(id)
        selectionChanged = true
      }
      autoSet.delete(id)
      autoChanged = true
    }
  }

  if (selectionChanged) selectedAssistIds.value = Array.from(selectedSet)
  if (autoChanged) autoAddedAssistIds.value = Array.from(autoSet)

  // Snapshot
  prevLockedIds.value = new Set(current)
}, {immediate: true})

// When this carousel mounts or when the selected package is cleared while we're not
// in this view, previously auto-added items may still linger in the selection.
// Proactively clean them up whenever no package is selected.
function cleanupAutoAddedIfNoPackage() {
  if (selectedPackageIdState.value) return
  if (!autoAddedAssistIds.value.length) return

  const selectedSet = new Set(selectedAssistIds.value)
  let changed = false
  for (const id of autoAddedAssistIds.value) {
    if (selectedSet.has(id)) {
      selectedSet.delete(id)
      changed = true
    }
  }
  if (changed) selectedAssistIds.value = Array.from(selectedSet)
  // Clear the auto-added markers since no package is selected anymore
  if (autoAddedAssistIds.value.length) autoAddedAssistIds.value = []
}

onMounted(() => {
  cleanupAutoAddedIfNoPackage()
})

watch(selectedPackageIdState, () => {
  cleanupAutoAddedIfNoPackage()
})

function isLocked(id: string): boolean {
  return lockedOptionIds.value.has(id)
}

function isSelected(id: string): boolean {
  return selectedAssistIds.value.includes(id)
}

function onToggle(id: string, checked: boolean) {
  // Ignore attempts to toggle locked items (checkbox is disabled, but guard anyway)
  if (isLocked(id)) return
  const set = new Set(selectedAssistIds.value)
  if (checked) set.add(id)
  else set.delete(id)
  selectedAssistIds.value = Array.from(set)
}

function imageSrcFor(o: DriverAssistOption) {
  const file = encodeURIComponent(o.optionId) + '.webp'
  return `/img/cfg-equipment-options/${file}`
}
</script>

<style scoped></style>

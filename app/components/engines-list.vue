<template>
  <section class="p-4 border rounded">
    <header class="mb-3 flex items-center justify-between">
      <h2 class="font-semibold">Engines</h2>
      <button class="px-2 py-1 text-sm border rounded" @click="refresh">Refresh</button>
    </header>

    <div v-if="pending">Loading engines…</div>
    <div v-else-if="error" class="text-red-600">Failed to load: {{ error.message }}</div>
    <div v-else>
      <p class="text-sm mb-2">Found {{ engines?.length || 0 }} engine(s).</p>

      <table v-if="engines && engines.length" class="w-full text-sm border-collapse">
        <thead>
        <tr class="text-left border-b">
          <th class="py-1 pr-2">ID</th>
          <th class="py-1 pr-2">Name</th>
          <th class="py-1 pr-2">Power (kW)</th>
          <th class="py-1 pr-2">Top speed (km/h)</th>
          <th class="py-1 pr-2">Fuel</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="e in engines" :key="e.engineId" class="border-b hover:bg-gray-50">
          <td class="py-1 pr-2">{{ e.engineId }}</td>
          <td class="py-1 pr-2">{{ e.engineName }}</td>
          <td class="py-1 pr-2">{{ e.powerKw ?? '—' }}</td>
          <td class="py-1 pr-2">{{ e.topSpeedKph ?? '—' }}</td>
          <td class="py-1 pr-2">{{ e.fuelType ?? (e.isElectric ? 'electric' : '—') }}</td>
        </tr>
        </tbody>
      </table>

      <p v-else class="italic text-gray-500">No engines found.</p>
    </div>
  </section>

</template>

<script lang="ts" setup>
type Engine = {
  engineId: string
  modelId: string | null
  engineName: string | null
  powerKw: number | null
  topSpeedKph: number | null
  timeTo100kph: string | number | null
  isElectric: boolean | null
  isHybrid: boolean | null
  fuelType: string | null
  co2EmissionsGKm: number | null
  wltpConsumptionLiters: string | number | null
  wltpConsumptionKwh: string | number | null
  electricRangeKm: number | null
  drivetrain: string | null
  price: number | null
}

const {data, error, pending, refresh} = await useFetch<Engine[]>('/api/configurator/engines')
const engines = computed(() => data.value ?? [])
</script>

<style scoped>
table {
  border-spacing: 0;
}

th, td {
  border-right: 1px solid #e5e7eb;
}

th:last-child, td:last-child {
  border-right: none;
}
</style>

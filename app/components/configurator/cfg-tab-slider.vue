<template>
  <div class="w-full">
    <UTabs v-model="selectedTab" :items="items" class="w-full">
      <template #account="{ item }">
        <div class="py-4">
          <h3 class="text-lg font-semibold mb-2">{{ item.label }}</h3>
          <p>Manage your account settings and preferences here.</p>
        </div>
      </template>

      <template #notifications="{ item }">
        <div class="py-4">
          <h3 class="text-lg font-semibold mb-2">{{ item.label }}</h3>
          <p>Configure your notification preferences and alerts.</p>
        </div>
      </template>

      <template #security="{ item }">
        <div class="py-4">
          <h3 class="text-lg font-semibold mb-2">{{ item.label }}</h3>
          <p>Update your security settings and password options.</p>
        </div>
      </template>
    </UTabs>
  </div>
</template>

<script lang="ts" setup>
import type {TabsItem} from '@nuxt/ui'

const selectedTab = ref<string>('account')

const items: TabsItem[] = [
  {
    label: 'Account',
    icon: 'i-lucide-user',
    slot: 'account'
  },
  {
    label: 'Notifications',
    icon: 'i-lucide-bell',
    slot: 'notifications'
  },
  {
    label: 'Security',
    icon: 'i-lucide-lock',
    slot: 'security'
  }
]
</script>

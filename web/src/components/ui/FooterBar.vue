<script setup lang="ts">
import { containerMaxW } from '@/config.js'
import BaseLevel from '@/components/ui/BaseLevel.vue'
import { store as branding } from '!/branding'

const year = new Date().getFullYear()
const brandingStore = branding()
</script>

<template>
  <footer class="py-2 px-6" :class="containerMaxW">
    <BaseLevel>
      <div class="text-center md:text-left">
        <!-- eslint-disable-next-line @intlify/vue-i18n/no-raw-text -->
        <b>{{ year }} {{ brandingStore.branding.app_name }} E2EE Drive</b>
        <slot />
      </div>
    </BaseLevel>
  </footer>
</template>

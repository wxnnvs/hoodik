<script lang="ts" setup>
import { store as branding } from '!/branding'

const brandingStore = branding()
</script>

<template>
  <div
    v-if="brandingStore.branding.announcement"
    role="status"
    class="px-6 py-3 text-center text-sm font-medium text-white bg-redish-500"
  >
    {{ brandingStore.branding.announcement }}
  </div>
</template>

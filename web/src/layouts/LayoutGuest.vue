<script setup lang="ts">
import { store as style } from '!/style'
import PuppyLoader from '@/components/ui/PuppyLoader.vue'
import BrandingAnnouncement from '@/components/ui/BrandingAnnouncement.vue'
import { store as register } from '!/auth/register'
import { ref } from 'vue'

const styleStore = style()
const registerStore = register()
const puppyLoader = ref(true)

// This layout has no parent Suspense boundary, so keep setup synchronous.
registerStore.getStatus()
</script>

<template>
  <div :class="{ dark: styleStore.darkMode }">
    <div class="bg-paper-50 text-brownish-900 dark:bg-brownish-800 dark:text-dirty-white">
      <BrandingAnnouncement />
      <Suspense>
        <slot />

        <template #fallback>
          <div
            class="flex min-h-screen items-center justify-center bg-gradient-to-tr from-paper-100 via-paper-50 to-paper-100 dark:from-brownish-700 dark:via-brownish-900 dark:to-brownish-800"
          >
            <PuppyLoader v-model="puppyLoader" />
          </div>
        </template>
      </Suspense>
    </div>
  </div>
</template>

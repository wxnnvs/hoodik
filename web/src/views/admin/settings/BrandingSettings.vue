<script lang="ts" setup>
import CardBox from '@/components/ui/CardBox.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import type { Data } from 'types/admin/settings'
import { computed } from 'vue'
import { mdiBrush, mdiContentSave } from '@mdi/js'

const props = defineProps<{
  modelValue?: Data
  loading: boolean
  error?: string
}>()

const emits = defineEmits(['update:modelValue', 'save'])

const data = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emits('update:modelValue', value)
  }
})
</script>

<template>
  <CardBox v-if="data">
    <div
      class="-mx-4 -mt-4 px-6 py-5 border-b border-paper-200 dark:border-brownish-700/50 rounded-t-2xl"
    >
      <div class="flex items-center gap-2">
        <BaseIcon :path="mdiBrush" :size="14" class="text-brownish-400 dark:text-brownish-50" />
        <p class="text-xs font-semibold text-brownish-400 dark:text-brownish-50">
          {{ $t('admin.settings.branding') }}
        </p>
      </div>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label for="branding-app-name" class="block text-xs font-medium mb-1">
            {{ $t('admin.settings.appName') }}
          </label>
          <input
            id="branding-app-name"
            v-model="data.branding.app_name"
            type="text"
            maxlength="80"
            :disabled="loading"
            class="w-full bg-white dark:bg-brownish-800 border border-paper-300 dark:border-brownish-700 text-sm rounded-lg px-3 py-2"
          />
          <p class="mt-1 text-xs text-brownish-400 dark:text-brownish-50">
            {{ $t('admin.settings.appNameHint') }}
          </p>
        </div>

        <div>
          <label for="branding-logo-url" class="block text-xs font-medium mb-1">
            {{ $t('admin.settings.logoUrl') }}
          </label>
          <input
            id="branding-logo-url"
            v-model="data.branding.logo_url"
            type="text"
            maxlength="2048"
            :disabled="loading"
            class="w-full bg-white dark:bg-brownish-800 border border-paper-300 dark:border-brownish-700 text-sm rounded-lg px-3 py-2"
          />
          <p class="mt-1 text-xs text-brownish-400 dark:text-brownish-50">
            {{ $t('admin.settings.logoUrlHint') }}
          </p>
        </div>

        <div>
          <label for="branding-primary-color" class="block text-xs font-medium mb-1">
            {{ $t('admin.settings.primaryColor') }}
          </label>
          <div class="flex items-center gap-3">
            <input
              id="branding-primary-color"
              v-model="data.branding.primary_color"
              type="color"
              :disabled="loading"
              class="h-10 w-16 rounded-lg border border-paper-300 dark:border-brownish-700 bg-white dark:bg-brownish-800 p-1"
            />
            <span class="text-sm font-mono">{{ data.branding.primary_color }}</span>
          </div>
        </div>

        <div>
          <label for="branding-login-banner" class="block text-xs font-medium mb-1">
            {{ $t('admin.settings.loginBanner') }}
          </label>
          <textarea
            id="branding-login-banner"
            v-model="data.branding.login_banner"
            maxlength="1000"
            rows="3"
            :disabled="loading"
            class="w-full bg-white dark:bg-brownish-800 border border-paper-300 dark:border-brownish-700 text-sm rounded-lg px-3 py-2"
          />
        </div>

        <div class="sm:col-span-2">
          <label for="branding-announcement" class="block text-xs font-medium mb-1">
            {{ $t('admin.settings.globalAnnouncement') }}
          </label>
          <textarea
            id="branding-announcement"
            v-model="data.branding.announcement"
            maxlength="1000"
            rows="3"
            :disabled="loading"
            class="w-full bg-white dark:bg-brownish-800 border border-paper-300 dark:border-brownish-700 text-sm rounded-lg px-3 py-2"
          />
        </div>
      </div>
    </div>

    <div class="-mx-4 -mb-4 px-6 py-4 rounded-b-2xl">
      <div
        v-if="error"
        class="rounded-lg bg-redish-500/10 border border-redish-500/30 px-4 py-3 mb-3"
      >
        <p class="text-sm text-redish-400 dark:text-redish-100">{{ error }}</p>
      </div>
      <BaseButton
        color="info"
        :disabled="loading"
        :icon="mdiContentSave"
        :label="loading ? $t('admin.settings.saving') : $t('admin.settings.saveSettings')"
        @click="emits('save')"
      />
    </div>
  </CardBox>
</template>

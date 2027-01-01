import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Branding } from 'types/admin/settings'

const defaultBranding = (): Branding => ({
  app_name: import.meta.env.APP_NAME || 'Hoodik',
  logo_url: '',
  primary_color: '#A43144',
  login_banner: '',
  announcement: ''
})

const colorShades = {
  50: { white: 0.85 },
  100: { white: 0.72 },
  200: { white: 0.58 },
  300: { white: 0.4 },
  400: { white: 0.22 },
  500: { white: 0 },
  600: { black: 0.12 },
  700: { black: 0.25 },
  800: { black: 0.4 },
  900: { black: 0.62 },
  950: { black: 0.78 }
} as const

export const store = defineStore('branding', () => {
  const _branding = ref<Branding>(defaultBranding())
  const branding = computed<Branding>(() => _branding.value)

  function setBranding(value: Branding) {
    const fallback = defaultBranding()
    const appName = value.app_name.trim() || fallback.app_name
    const color = /^#[\da-f]{6}$/i.test(value.primary_color)
      ? value.primary_color
      : fallback.primary_color
    const channels = color
      .slice(1)
      .match(/.{2}/g)
      ?.map((part) => Number.parseInt(part, 16))

    _branding.value = { ...value, app_name: appName, primary_color: color }

    if (color.toLowerCase() === fallback.primary_color.toLowerCase()) {
      for (const shade of Object.keys(colorShades)) {
        document.documentElement.style.removeProperty(`--brand-primary-${shade}`)
      }
    } else if (channels) {
      for (const [shade, blend] of Object.entries(colorShades)) {
        const factor = 'white' in blend ? blend.white : blend.black
        const target = 'white' in blend ? 255 : 0
        const rgb = channels.map((channel) => Math.round(channel * (1 - factor) + target * factor))
        document.documentElement.style.setProperty(`--brand-primary-${shade}`, rgb.join(' '))
      }
    }

    const previousName = window.defaultDocumentTitle
    window.defaultDocumentTitle = appName
    if (document.title === previousName) {
      document.title = appName
    } else if (previousName && document.title.endsWith(` — ${previousName}`)) {
      document.title = `${document.title.slice(0, -previousName.length)}${appName}`
    }
  }

  return { branding, setBranding }
})

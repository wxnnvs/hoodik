import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { store as branding } from '../../services/branding'
import BrandingAnnouncement from '../../src/components/ui/BrandingAnnouncement.vue'

describe('Branding store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    for (const shade of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
      document.documentElement.style.removeProperty(`--brand-primary-${shade}`)
    }
    window.defaultDocumentTitle = 'Hoodik'
    document.title = 'Hoodik'
  })

  it('applies the app name and a custom color palette', () => {
    const store = branding()

    store.setBranding({
      app_name: 'Northstar',
      logo_url: '/logo.svg',
      primary_color: '#2255AA',
      login_banner: 'Welcome',
      announcement: 'Maintenance'
    })

    expect(store.branding.app_name).toBe('Northstar')
    expect(window.defaultDocumentTitle).toBe('Northstar')
    expect(document.documentElement.style.getPropertyValue('--brand-primary-500')).toBe('34 85 170')
  })

  it('uses the built-in palette when restoring the default color', () => {
    const store = branding()
    document.documentElement.style.setProperty('--brand-primary-500', '1 2 3')

    store.setBranding({
      app_name: '',
      logo_url: '',
      primary_color: '#A43144',
      login_banner: '',
      announcement: ''
    })

    expect(document.documentElement.style.getPropertyValue('--brand-primary-500')).toBe('')
  })

  it('shows a global announcement across the app shell', () => {
    const store = branding()
    store.setBranding({
      app_name: '',
      logo_url: '',
      primary_color: '#A43144',
      login_banner: '',
      announcement: 'Maintenance tonight'
    })

    const wrapper = mount(BrandingAnnouncement)

    expect(wrapper.text()).toContain('Maintenance tonight')
    expect(wrapper.attributes('role')).toBe('status')
  })
})

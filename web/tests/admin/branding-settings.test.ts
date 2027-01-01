import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BrandingSettings from '../../src/views/admin/settings/BrandingSettings.vue'
import type { Data } from '../../types/admin/settings'

function buildSettings(): Data {
  return {
    users: {
      allow_register: true,
      enforce_email_activation: false,
      email_whitelist: { rules: [] },
      email_blacklist: { rules: [] }
    },
    sharing: { enabled: true, default_cipher: 'aegis128l', link_cipher: 'ascon128a' },
    branding: {
      app_name: '',
      logo_url: '',
      primary_color: '#A43144',
      login_banner: '',
      announcement: ''
    }
  }
}

describe('Admin branding settings', () => {
  it('binds the name, logo, color, and banner fields to settings', async () => {
    const settings = buildSettings()
    const wrapper = mount(BrandingSettings, {
      props: { modelValue: settings, loading: false },
      global: {
        stubs: {
          CardBox: { template: '<div><slot /></div>' },
          BaseButton: { template: '<button><slot /></button>' },
          BaseIcon: { template: '<span />' }
        }
      }
    })

    await wrapper.find('#branding-app-name').setValue('Northstar')
    await wrapper.find('#branding-logo-url').setValue('/images/logo.svg')
    await wrapper.find('#branding-primary-color').setValue('#2255aa')
    await wrapper.find('#branding-login-banner').setValue('Welcome')
    await wrapper.find('#branding-announcement').setValue('Maintenance tonight')

    expect(settings.branding).toEqual({
      app_name: 'Northstar',
      logo_url: '/images/logo.svg',
      primary_color: '#2255aa',
      login_banner: 'Welcome',
      announcement: 'Maintenance tonight'
    })
  })
})

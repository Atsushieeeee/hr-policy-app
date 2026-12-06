import { createVuetify } from 'vuetify'
import type { IconProps, IconSet } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

// デザインの線のアイコンを、SVGで描く。`ui:名前` で指定する
const ui: IconSet = {
  component: (props: IconProps) =>
    h(
      'svg',
      {
        viewBox: '0 0 24 24',
        width: '1em',
        height: '1em',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 1.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      },
      (uiIcons[props.icon as string] ?? []).map((d) => h('path', { d })),
    ),
}

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    icons: {
      defaultSet: 'mdi',
      // アラートのアイコンは、デザインの線のアイコンにする
      aliases: { ...aliases, info: 'ui:info', success: 'ui:check-circle', warning: 'ui:warning', error: 'ui:x-circle' },
      sets: { mdi, ui },
    },
    theme: {
      defaultTheme: 'light',
      themes: {
        light: {
          colors: {
            primary: '#0F6B6B',
            background: '#F6F7F8',
            surface: '#FFFFFF',
            'on-background': '#505050',
            'on-surface': '#505050',
            error: '#B42318',
            warning: '#DC6803',
            success: '#1B7A43',
          },
          variables: {
            'border-color': '#E4E7EC',
            'border-opacity': 1,
            'high-emphasis-opacity': 1,
            'medium-emphasis-opacity': 0.75,
          },
        },
      },
    },
    defaults: {
      VBtn: { rounded: 'lg' },
      VCheckbox: { color: 'primary' },
      VCheckboxBtn: { color: 'primary' },
      VCard: { rounded: 'lg', elevation: 0, border: true },
      VTextField: { variant: 'outlined', density: 'comfortable' },
      VTextarea: { variant: 'outlined', density: 'comfortable' },
      VSelect: { variant: 'outlined', density: 'comfortable' },
      VAutocomplete: { variant: 'outlined', density: 'comfortable' },
      VAlert: { rounded: 'lg' },
      VTooltip: { location: 'bottom' },
    },
  })
  nuxtApp.vueApp.use(vuetify)
})

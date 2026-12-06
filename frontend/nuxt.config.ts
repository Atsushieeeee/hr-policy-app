import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

// コンテナ内からバックエンドへ中継する際の宛先（docker compose のサービス名）
const apiProxyTarget = process.env.API_PROXY_TARGET || 'http://backend:8000'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // 認証必須の社内アプリでSEOは不要なため、SPAモードで動かす
  ssr: false,
  devtools: { enabled: true },

  // composables/api 配下は、リソースごとのサブディレクトリも自動インポートの対象にする
  imports: { dirs: ['composables/api/**'] },

  css: ['@mdi/font/css/materialdesignicons.css', 'vuetify/styles', '~/assets/css/main.css'],
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap',
        },
      ],
    },
  },
  build: { transpile: ['vuetify'] },
  vite: {
    vue: { template: { transformAssetUrls } },
  },
  modules: [
    '@nuxt/eslint',
    '@pinia/nuxt',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        config.plugins!.push(vuetify({ autoImport: true }))
      })
    },
  ],

  // ブラウザからは同一オリジンの /api/* を呼び、Nuxtがバックエンドへ中継する（CORS設定が不要）
  routeRules: {
    '/api/**': { proxy: `${apiProxyTarget}/api/**` },
  },
})

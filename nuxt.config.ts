// https://nuxt.com/docs/api/configuration/nuxt-config
import {resolve} from "path";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  imports: {
    autoImport: true
  },
  alias: {
    '@': resolve(__dirname, './'),
    '@assets': resolve(__dirname, 'assets'),
    '@fonts': resolve(__dirname, 'assets/fonts'),
    '@icons': resolve(__dirname, 'assets/icons'),
    '@styles': resolve(__dirname, 'assets/styles'),
    '@components': resolve(__dirname, 'components'),
    '@composable': resolve(__dirname, 'composable'),
  },
  components: true,
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss', '@nuxtjs/i18n'],
  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    vueI18n: './i18n.config.ts',
    locales: [
      { code: 'ru', file: 'ru.json' },
      { code: 'en', file: 'en.json' }
    ],
    langDir: 'locales/',
  },
})
import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {configDefaults} from 'vitest/config'

const {GH_PAGES} = process.env

// https://vite.dev/config/
export default defineConfig({
  base: GH_PAGES ? `/mstroy-task` : undefined,
  plugins: [vue()],
  test: {
    environment: `node`,
    exclude: [...configDefaults.exclude, `e2e/**`, `tmp/**`],
  },
})

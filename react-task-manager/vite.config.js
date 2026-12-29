import react from '@vitejs/plugin-react'
import { transformWithOxc } from 'vite'
import { defineConfig } from 'vitest/config'

// The brief asks for App.js and index.js, but Vite only reads JSX from .jsx files by default.
const jsxInJs = {
  name: 'jsx-in-js',
  enforce: 'pre',
  transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null
    return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } })
  },
}

export default defineConfig({
  plugins: [jsxInJs, react()],
  // The dev server scans the files once before the plugins run, so it needs the same rule.
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/rebowltion/' : '/',
  cacheDir: join(tmpdir(), 'rebowltion-vite-cache'),
  plugins: [react()],
}))

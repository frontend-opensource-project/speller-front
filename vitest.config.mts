import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    // 화면 없이 확인할 수 있는 함수만 테스트한다
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})

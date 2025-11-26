import { defineConfig } from "vitest/config"

const isDeno = process.versions.deno !== undefined
const isBun = process.versions.bun !== undefined

export default defineConfig({
  test: {
    projects: [
      "packages/*/vitest.config.ts"
    ]
  }
})
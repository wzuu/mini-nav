import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { deflateRawSync } from 'node:zlib'
import { shorelinePixels } from './scripts/shoreline'

const { field, n } = shorelinePixels()
// Adjacent pixels change slowly. Encode differences before compression.
for (let i = field.length - 1; i >= 4; i--) field[i] -= field[i - 4]
export default {
  plugins: [tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  base: './',
  define: {
    __COAST__: JSON.stringify(deflateRawSync(field, { level: 9 }).toString('base64')),
    __COAST_SIZE__: n,
  },
  build: {
    chunkSizeWarningLimit: process.env.ISLET_INLINE ? 1300 : 850,
    ...(process.env.ISLET_INLINE
      ? { outDir: 'output/inline', rollupOptions: { output: { inlineDynamicImports: true } } }
      : {}),
  },
}

import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Static site for GitHub Pages: every page is prerendered to plain HTML in dist/client.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // mentions-legales.html instead of mentions-legales/index.html: no redirect on GitHub Pages
        autoSubfolderIndex: false,
        filter: ({ path }) => !path.includes('#'),
      },
      pages: [{ path: '/404' }],
    }),
    viteReact(),
  ],
})

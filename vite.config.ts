import { defineConfig } from 'vite';

/**
 * Vite config — tối ưu cho YouTube Playables:
 * - Output vào dist/ để dễ zip
 * - Base path tương đối (./) để chạy trong iframe Playables
 * - Không tạo sourcemap ở production (giảm size ZIP)
 * - Inline asset nhỏ dưới 4KB (giảm số HTTP request)
 * - Chunk Phaser riêng để cache tốt hơn khi hot-fix
 */
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2020',
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          phaser: ['phaser'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true, // Cho phép access từ Codespaces / mobile trong LAN
    open: false,
  },
});

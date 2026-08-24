import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    // 0.0.0.0 暴露局域网 - 仅本地 dev 用 'localhost' 即可
    host: 'localhost',
  },
  build: {
    outDir: 'dist',
    // 生产构建不暴露源码
    sourcemap: false,
  },
});
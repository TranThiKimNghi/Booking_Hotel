
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // Cần import module path của Node.js

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Thiết lập @ trỏ đến thư mục src
      '@': path.resolve(__dirname, './src'), 
    },
  },
});
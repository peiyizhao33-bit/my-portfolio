import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from "vite-plugin-singlefile" // 引入这个插件

export default defineConfig({
  plugins: [react(), viteSingleFile()], // 启用插件
  base: './'
})
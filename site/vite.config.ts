// 랜섬119 (ransom119.kr) — 포체인스가 만들어 준 WAS 사이트를 GitHub Pages 정적 사이트로 (2026-12-09)
// Replit 전용 설정(PORT · BASE_PATH · 플러그인)은 뺐습니다. 빌드 결과는 저장소 맨 위 docs/ 로 나갑니다.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: { outDir: path.resolve(import.meta.dirname, "..", "docs"), emptyOutDir: true },
});

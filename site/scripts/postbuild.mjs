// GitHub Pages: 주소(/nullscan 등)로 바로 들어와도 화면이 나오게 404.html = index.html, 그리고 CNAME
import { copyFileSync, writeFileSync, mkdirSync } from "fs";
const out = new URL("../../docs/", import.meta.url);
copyFileSync(new URL("index.html", out), new URL("404.html", out));
// 각 페이지 주소에도 index.html을 두어 404가 아닌 200으로 열리게 (검색 노출 · 미리보기용)
for (const r of ["nullscan","bytedock","about","solutions","partnership","contact","urgent","status","terms","privacy"]) {
  mkdirSync(new URL(r + "/", out), { recursive: true });
  copyFileSync(new URL("index.html", out), new URL(r + "/index.html", out));
}
writeFileSync(new URL("CNAME", out), "ransom119.kr\n");
writeFileSync(new URL(".nojekyll", out), "");
console.log("postbuild: 404.html · CNAME · .nojekyll");

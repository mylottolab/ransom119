// GitHub Pages: 주소(/nullscan 등)로 바로 들어와도 화면이 나오게 404.html = index.html, 그리고 CNAME
import { copyFileSync, writeFileSync } from "fs";
const out = new URL("../../docs/", import.meta.url);
copyFileSync(new URL("index.html", out), new URL("404.html", out));
writeFileSync(new URL("CNAME", out), "ransom119.kr\n");
writeFileSync(new URL(".nojekyll", out), "");
console.log("postbuild: 404.html · CNAME · .nojekyll");

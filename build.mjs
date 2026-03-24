import { build } from "esbuild";
import fs from "node:fs";

// 1. 打包客户端 JS
await build({
  entryPoints: ["src/templates/ssr/client.ts"],
  bundle: true,
  outfile: "public/bundle.js",
  format: "iife",
  target: "es2022",
  minify: process.argv.includes("--minify"),
  sourcemap: true,
});
console.log("✅ Client bundle built → public/bundle.js");

// 1.5 打包 CSR 客户端 JS
await build({
  entryPoints: ["src/templates/csr/client.ts"],
  bundle: true,
  outfile: "public/csr-bundle.js",
  format: "iife",
  target: "es2022",
  minify: process.argv.includes("--minify"),
  sourcemap: true,
});
console.log("✅ CSR bundle built → public/csr-bundle.js");

// 2. SSG — 在构建时生成静态 HTML 页面
// 使用 tsx 加载 TypeScript 模板
const { layout: SSGLayout } = await import("./src/templates/ssg/html.ts");

const buildTime = new Date().toLocaleString("zh-CN", {
  timeZone: "Asia/Shanghai",
});

const html = SSGLayout(buildTime);

fs.writeFileSync("public/ssg.html", html, "utf-8");
console.log("✅ SSG page generated → public/ssg.html");

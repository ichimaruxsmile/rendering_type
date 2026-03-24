import express from "express";
import path from "node:path";
import fs from "node:fs";

import { fileURLToPath } from "node:url";
import { layout } from "./templates/ssr/html.js";
import { layout as isrLayout } from "./templates/isr/html.js";
import { layout as csrLayout } from "./templates/csr/html.js";


const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// 静态文件服务
// express.static() 将 "../public" 映射为服务器的根路径 "/"
app.use(express.static(path.resolve(__dirname, "../public")));

// ==================== SSR ====================
// 首页路由 — 服务端渲染
app.get("/", (_req, res) => {
  const currentTime = new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
  });

  const html = layout({
    currentTime,
  });
  res.type("html").send(html);
});

// ==================== SSG ====================
// SSG 页面 — 不需要路由！
// public/ssg.html 在构建时由 build.mjs 生成，当前由 express.static 直接托管。通过nginx或其他配置也可以进行托管
// 访问 /ssg.html 即可，无需服务端运行时渲染

// app.get('/ssg', (_req, res) => {
//   const html = fs.readFileSync(path.resolve(__dirname, "../public/ssg.html"), "utf-8");
//   res.type("html").send(html);
// })

// ==================== ISR ====================
// ISR（Incremental Static Regeneration）— 增量静态再生
// 核心思路：缓存 HTML + 定时后台再生
const ISR_REVALIDATE_SECONDS = 10; // 缓存有效期（秒），方便测试设为 10 秒

let isrCache: { html: string; generatedAt: number } | null = null;
let isRegenerating = false;

function generateIsrHtml(): string {
  const time = new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" });
  return isrLayout(time, ISR_REVALIDATE_SECONDS);
}

app.get("/isr", (_req, res) => {
  const now = Date.now();

  // 1. 无缓存 → 首次生成
  if (!isrCache) {
    const html = generateIsrHtml();
    isrCache = { html, generatedAt: now };
    console.log("  [ISR] 首次生成缓存");
    res.type("html").send(html);
    return;
  }

  const age = (now - isrCache.generatedAt) / 1000;

  // 2. 缓存未过期 → 直接返回（和 SSG 一样快）
  if (age < ISR_REVALIDATE_SECONDS) {
    console.log(`  [ISR] 命中缓存（${age.toFixed(1)}s / ${ISR_REVALIDATE_SECONDS}s）`);
    res.type("html").send(isrCache.html);
    return;
  }

  // 3. 缓存已过期 → 返回旧内容 (stale)，同时后台再生
  console.log(`  [ISR] 缓存过期（${age.toFixed(1)}s），返回 stale，后台再生中...`);
  res.type("html").send(isrCache.html);

  if (!isRegenerating) {
    isRegenerating = true;
    // 模拟异步再生（实际场景中可能需要去数据库/API取最新数据）
    setTimeout(() => {
      const html = generateIsrHtml();
      isrCache = { html, generatedAt: Date.now() };
      isRegenerating = false;
      console.log("  [ISR] ✅ 后台再生完成");
    }, 100);
  }
});

// ==================== CSR ====================
// CSR（Client-Side Rendering）— 客户端渲染
// 服务端只返回空壳 HTML，所有内容由浏览器端 JS 生成
app.get("/csr", (_req, res) => {
  const html = csrLayout();
  res.type("html").send(html);
});

app.listen(PORT, () => {
  console.log(`🚀 SSR server running at http://localhost:${PORT}`);
  console.log(`   SSR → http://localhost:${PORT}/`);
  console.log(`   SSG → http://localhost:${PORT}/ssg.html`);
  console.log(`   ISR → http://localhost:${PORT}/isr`);
  console.log(`   CSR → http://localhost:${PORT}/csr`);
});

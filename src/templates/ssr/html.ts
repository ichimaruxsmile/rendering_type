export interface LayoutOptions {
  currentTime: string;
}

export function layout({ currentTime }: LayoutOptions): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="SSR Template - Node.js SSR Template" />
  <title>SSR Template</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div id="app">
  <header class="hero">
      <div class="hero-glow"></div>
      <h1 class="hero-title">
        <span class="gradient-text">SSR Template</span>
      </h1>
      <p class="hero-subtitle">基于 Node.js 的服务端渲染模板</p>
      <p class="hero-meta">页面由服务端于 <strong>${currentTime}</strong> 渲染生成</p>
    </header>

    <main class="container">
      <div class="card-grid">
        <section class="card card-interactive" id="counter-card">
          <div class="card-icon">⚡</div>
          <h2>交互式计数器</h2>
          <p class="card-desc">服务端渲染 HTML，客户端激活交互</p>
          <div class="counter">
            <button class="btn btn-minus" id="btn-decrement" aria-label="减少">−</button>
            <span class="counter-value" id="counter-display">0</span>
            <button class="btn btn-plus" id="btn-increment" aria-label="增加">+</button>
          </div>
        </section>

        <section class="card">
          <div class="card-icon">🖥️</div>
          <h2>服务端渲染</h2>
          <p class="card-desc">此页面的 HTML 完全在服务端生成，无需 UI 框架。禁用 JavaScript 后页面内容依然可见。</p>
          <div class="tag-group">
            <span class="tag">Express</span>
            <span class="tag">TypeScript</span>
            <span class="tag">Template Functions</span>
          </div>
        </section>

        <section class="card">
          <div class="card-icon">🚀</div>
          <h2>极速构建</h2>
          <p class="card-desc">使用 esbuild 打包客户端脚本，从源码到产物只需毫秒级时间。</p>
          <div class="tag-group">
            <span class="tag">esbuild</span>
            <span class="tag">ESM</span>
            <span class="tag">Sourcemap</span>
          </div>
        </section>
      </div>

      <section class="card card-wide" id="features-card">
        <h2>✨ 核心特性</h2>
        <ul class="feature-list">
          <li>
            <span class="feature-bullet">01</span>
            <div>
              <strong>零框架依赖</strong>
              <p>纯 TypeScript 模板函数，没有 React/Vue/Svelte，回归本质。</p>
            </div>
          </li>
          <li>
            <span class="feature-bullet">02</span>
            <div>
              <strong>完整 SSR 流程</strong>
              <p>服务端生成 HTML → 浏览器展示 → 客户端 JS 激活交互。</p>
            </div>
          </li>
          <li>
            <span class="feature-bullet">03</span>
            <div>
              <strong>开发体验</strong>
              <p>tsx watch 热更新，esbuild 极速打包，TypeScript 类型安全。</p>
            </div>
          </li>
        </ul>
      </section>
    </main>

    <footer class="footer">
      <p><a href="/ssg.html" class="link">查看 SSG 页面 →</a> &middot; SSR Template &middot; Powered by Node.js + Express</p>
    </footer>
  </div>
  <script src="/bundle.js" defer></script>
</body>
</html>`;
}

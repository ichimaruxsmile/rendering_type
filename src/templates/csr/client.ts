/**
 * CSR 客户端脚本
 * 页面的所有 DOM 内容都由这个脚本在浏览器中生成
 */

function render(): void {
  const app = document.getElementById("app");
  if (!app) return;

  const currentTime = new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
  });

  app.innerHTML = `
    <header class="hero">
      <div class="hero-glow"></div>
      <h1 class="hero-title">
        <span class="gradient-text">CSR 页面</span>
      </h1>
      <p class="hero-subtitle">客户端渲染（Client-Side Rendering）</p>
      <p class="hero-meta">页面由浏览器于 <strong>${currentTime}</strong> 渲染生成</p>
    </header>

    <main class="container">
      <div class="card-grid">
        <section class="card card-wide">
          <div class="card-icon">🌐</div>
          <h2>查看页面源代码</h2>
          <p class="card-desc">
            右键 → 查看页面源代码（View Page Source），你会发现 <code>&lt;div id="app"&gt;&lt;/div&gt;</code> 是空的！
            <br />所有你看到的内容都是由 JavaScript 在浏览器中动态生成的。
          </p>
          <div class="tag-group">
            <span class="tag">空壳 HTML</span>
            <span class="tag">JS 渲染</span>
            <span class="tag">SPA</span>
          </div>
        </section>

        <section class="card">
          <div class="card-icon">⚡</div>
          <h2>交互式计数器</h2>
          <p class="card-desc">无需 hydration，JS 直接创建并绑定事件</p>
          <div class="counter">
            <button class="btn btn-minus" id="btn-decrement" aria-label="减少">−</button>
            <span class="counter-value" id="counter-display">0</span>
            <button class="btn btn-plus" id="btn-increment" aria-label="增加">+</button>
          </div>
        </section>

        <section class="card">
          <div class="card-icon">📊</div>
          <h2>CSR 适用场景</h2>
          <ul class="feature-list compact-list">
            <li>
              <span class="feature-bullet">01</span>
              <div>
                <strong>后台管理系统</strong>
                <p>不需要 SEO，交互复杂</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">02</span>
              <div>
                <strong>用户登录后的页面</strong>
                <p>内容因用户而异，无法预渲染</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">03</span>
              <div>
                <strong>实时数据仪表盘</strong>
                <p>数据频繁变化，缓存无意义</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <section class="card card-wide">
        <h2>🧪 对比验证</h2>
        <ul class="feature-list">
          <li>
            <span class="feature-bullet">A</span>
            <div>
              <strong>禁用 JavaScript 后访问此页面</strong>
              <p>页面完全空白 — 因为所有内容都依赖 JS 渲染。而 <a href="/" class="link">SSR 首页</a> 禁用 JS 后仍有内容。</p>
            </div>
          </li>
          <li>
            <span class="feature-bullet">B</span>
            <div>
              <strong>打开 DevTools → Network</strong>
              <p>观察 HTML 响应体积极小（只有空壳），而 csr-bundle.js 包含了所有渲染逻辑。</p>
            </div>
          </li>
        </ul>
      </section>
    </main>

    <footer class="footer">
      <p>
        <a href="/" class="link">← SSR 首页</a>
        &middot; <a href="/ssg.html" class="link">SSG 页面</a>
        &middot; <a href="/isr" class="link">ISR 页面</a>
        &middot; CSR 页面（当前）
      </p>
    </footer>
  `;

  // CSR 中交互绑定直接在渲染后执行，不需要 hydration
  initCounter();
}

function initCounter(): void {
  const display = document.getElementById("counter-display");
  const btnIncrement = document.getElementById("btn-increment");
  const btnDecrement = document.getElementById("btn-decrement");
  if (!display || !btnIncrement || !btnDecrement) return;

  let count = 0;

  function update(): void {
    display!.textContent = String(count);
    display!.classList.add("counter-pop");
    setTimeout(() => display!.classList.remove("counter-pop"), 200);
  }

  btnIncrement.addEventListener("click", () => { count++; update(); });
  btnDecrement.addEventListener("click", () => { count--; update(); });
}

// DOM 加载完成后渲染
document.addEventListener("DOMContentLoaded", () => {
  render();
  console.log("✅ CSR render complete — 所有内容由浏览器生成");
});

export {}

export function layout(buildTime: string): string {
  return `
  <!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="SSR Template - Node.js SSR Template" />
  <title>SSR Template</title>
  <link rel="stylesheet" href="/styles.css" />
</head>

  <body>
    <header class="hero">
      <div class="hero-glow"></div>
      <h1 class="hero-title">
        <span class="gradient-text">SSG 页面</span>
      </h1>
      <p class="hero-subtitle">此页面在构建时静态生成</p>
    </header>

    <main class="container">
      <div class="card-grid">
        <section class="card card-wide">
          <div class="card-icon">📦</div>
          <h2>SSG vs SSR 对比</h2>
          <p class="card-desc">对比两种渲染模式的差异</p>
          <div class="compare-table">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>SSR（服务端渲染）</th>
                  <th>SSG（静态站点生成）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>HTML 生成时机</strong></td>
                  <td>每次请求时</td>
                  <td>构建时（仅一次）</td>
                </tr>
                <tr>
                  <td><strong>响应速度</strong></td>
                  <td>较慢（需要服务端计算）</td>
                  <td>极快（直接返回静态文件）</td>
                </tr>
                <tr>
                  <td><strong>内容实时性</strong></td>
                  <td>✅ 每次请求获取最新数据</td>
                  <td>❌ 构建后内容固定</td>
                </tr>
                <tr>
                  <td><strong>服务器压力</strong></td>
                  <td>较高</td>
                  <td>极低（可用 CDN 分发）</td>
                </tr>
                <tr>
                  <td><strong>适用场景</strong></td>
                  <td>动态数据、用户个性化</td>
                  <td>博客、文档、营销页</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <div class="card-icon">🕐</div>
          <h2>构建时间戳</h2>
          <p class="card-desc">这个时间在 <code>npm run build</code> 时就已确定，后续无论何时访问都不会变化：</p>
          <div class="timestamp-box">
            <span class="timestamp">${buildTime}</span>
          </div>
          <p class="card-desc" style="margin-top: 1rem; font-size: 0.8rem;">
            💡 对比 <a href="/" class="link">首页（SSR）</a>的时间戳，每次刷新都会更新
          </p>
        </section>

        <section class="card">
          <div class="card-icon">⚙️</div>
          <h2>工作原理</h2>
          <p class="card-desc">构建阶段执行流程：</p>
          <ul class="feature-list compact-list">
            <li>
              <span class="feature-bullet">01</span>
              <div>
                <strong>npm run build</strong>
                <p>触发 build.mjs 脚本</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">02</span>
              <div>
                <strong>调用模板函数</strong>
                <p>在 Node.js 中执行 ssgPage()，生成 HTML 字符串</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">03</span>
              <div>
                <strong>写入静态文件</strong>
                <p>将 HTML 写入 public/ssg.html</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">04</span>
              <div>
                <strong>Express 直接托管</strong>
                <p>express.static 直接返回，无需运行时渲染</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <section class="card card-wide">
        <h2>🧪 自己验证一下</h2>
        <ul class="feature-list">
          <li>
            <span class="feature-bullet">A</span>
            <div>
              <strong>多次刷新此页面</strong>
              <p>上面的"构建时间戳"始终不变 — 因为 HTML 是构建时生成的静态文件。</p>
            </div>
          </li>
          <li>
            <span class="feature-bullet">B</span>
            <div>
              <strong>多次刷新 <a href="/" class="link">首页（SSR）</a></strong>
              <p>页面上的"渲染时间"每次刷新都会更新 — 因为 HTML 是每次请求时实时生成的。</p>
            </div>
          </li>
        </ul>
      </section>
    </main>

    <footer class="footer">
      <p><a href="/" class="link">← 返回首页（SSR）</a> &middot; SSR Template</p>
    </footer>
  </body>
</html>
  `;
}

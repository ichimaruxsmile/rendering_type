/**
 * ISR (Incremental Static Regeneration) 页面模板
 * HTML 在首次请求时生成并缓存，到期后在后台重新生成
 */
export function layout(generatedTime: string, revalidateSeconds: number): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="ISR - Incremental Static Regeneration Demo" />
  <title>ISR 页面 — SSR Template</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div id="app">
    <header class="hero">
      <div class="hero-glow"></div>
      <h1 class="hero-title">
        <span class="gradient-text">ISR 页面</span>
      </h1>
      <p class="hero-subtitle">增量静态再生（Incremental Static Regeneration）</p>
    </header>

    <main class="container">
      <div class="card-grid">
        <section class="card card-wide">
          <div class="card-icon">🔄</div>
          <h2>SSR vs SSG vs ISR 对比</h2>
          <div class="compare-table">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>SSR</th>
                  <th>SSG</th>
                  <th>ISR ✨</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>HTML 生成时机</strong></td>
                  <td>每次请求时</td>
                  <td>构建时（仅一次）</td>
                  <td>首次请求 + 定时再生</td>
                </tr>
                <tr>
                  <td><strong>响应速度</strong></td>
                  <td>较慢</td>
                  <td>极快</td>
                  <td>首次较慢，之后极快</td>
                </tr>
                <tr>
                  <td><strong>内容实时性</strong></td>
                  <td>✅ 始终最新</td>
                  <td>❌ 构建后固定</td>
                  <td>⚡ 定时更新（${revalidateSeconds}秒）</td>
                </tr>
                <tr>
                  <td><strong>服务器压力</strong></td>
                  <td>高</td>
                  <td>极低</td>
                  <td>低（缓存命中时几乎无压力）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <div class="card-icon">🕐</div>
          <h2>缓存生成时间</h2>
          <p class="card-desc">此 HTML 的生成时间：</p>
          <div class="timestamp-box">
            <span class="timestamp">${generatedTime}</span>
          </div>
          <p class="card-desc" style="margin-top: 1rem; font-size: 0.8rem;">
            💡 在 <strong>${revalidateSeconds} 秒</strong>内刷新，时间不变（命中缓存）。<br />
            超过 ${revalidateSeconds} 秒后刷新，时间会更新（后台再生）。
          </p>
        </section>

        <section class="card">
          <div class="card-icon">⚙️</div>
          <h2>工作原理</h2>
          <ul class="feature-list compact-list">
            <li>
              <span class="feature-bullet">01</span>
              <div>
                <strong>首次请求</strong>
                <p>调用模板函数生成 HTML，缓存到内存，返回给浏览器</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">02</span>
              <div>
                <strong>缓存有效期内</strong>
                <p>直接返回缓存的 HTML（和 SSG 一样快）</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">03</span>
              <div>
                <strong>缓存过期后的请求</strong>
                <p>先返回旧缓存（stale），同时在后台重新生成新 HTML</p>
              </div>
            </li>
            <li>
              <span class="feature-bullet">04</span>
              <div>
                <strong>下一次请求</strong>
                <p>返回后台已更新好的新 HTML</p>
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
              <strong>快速多次刷新此页面</strong>
              <p>缓存生成时间不变 — 命中缓存，和 SSG 一样快。</p>
            </div>
          </li>
          <li>
            <span class="feature-bullet">B</span>
            <div>
              <strong>等待 ${revalidateSeconds} 秒后再刷新</strong>
              <p>第一次刷新还是旧时间（返回 stale），再刷一次就会看到新时间（后台已再生）。</p>
            </div>
          </li>
          <li>
            <span class="feature-bullet">C</span>
            <div>
              <strong>对比 <a href="/" class="link">SSR 首页</a></strong>
              <p>SSR 每次刷新时间都变。ISR 只在缓存过期后才变。</p>
            </div>
          </li>
        </ul>
      </section>
    </main>

    <footer class="footer">
      <p>
        <a href="/" class="link">← SSR 首页</a>
        &middot; <a href="/ssg.html" class="link">SSG 页面</a>
        &middot; ISR 页面（当前）
      </p>
    </footer>
  </div>
</body>
</html>`;
}

/**
 * CSR 页面 — 空壳 HTML
 * 服务端不渲染任何内容，只提供一个空的挂载点和 JS 引用
 */
export function layout(): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CSR 页面 — SSR Template</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <!-- CSR：服务端只返回空壳，所有内容由浏览器端 JS 渲染 -->
  <div id="app"></div>
  <script src="/csr-bundle.js" defer></script>
</body>
</html>`;
}

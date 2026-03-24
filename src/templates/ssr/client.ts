/**
 * 客户端脚本 — 在浏览器中为服务端渲染的 HTML 添加交互
 */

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

  btnIncrement.addEventListener("click", () => {
    count++;
    update();
  });

  btnDecrement.addEventListener("click", () => {
    count--;
    update();
  });
}

// DOM 加载完成后初始化
document.addEventListener("DOMContentLoaded", () => {
  initCounter();
  console.log("✅ Client hydration complete");
});

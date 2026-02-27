<template>
  <div class="suggestion-box">
    <h2 class="tabs-title">💬 我有建議</h2>
    <p>發現 bug？有建議？<br />歡迎通過 GitHub Issue 提出！</p>
    <p class="subtext">👇 點擊下方卡片跳轉對應倉庫</p>
    <div class="card-links">
      <a
          href="https://github.com/jengzang/dialects-js-frontend/issues"
          target="_blank"
          rel="noopener"
          class="card"
      >
        🐞 網頁運行有 bug❓<br />💡 對交互、UI 有建議❓
        <span class="thanks-link">👉 到前端倉庫提 Issue</span>
      </a>
      <a
          href="https://github.com/jengzang/dialects-build/issues"
          target="_blank"
          rel="noopener"
          class="card"
      >
        🔤 對字表有疑問❓<br />🎯 聲/韻/調 提取出錯❓
        <span class="thanks-link">👉 到字表處理倉庫提 Issue</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.suggestion-box {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  color: var(--text-primary);
  justify-content: center;
}

.suggestion-box p {
  font-size: 18px;
  color: var(--text-muted);
  margin: 8px 0;
}

.subtext {
  font-size: 15px;
  color: var(--text-muted);
}

.card-links {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: var(--glass-medium);
  padding: 20px;
  border-radius: 16px;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 18px;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  backdrop-filter: blur(4px);
  cursor: pointer;
  transform: scale(1);
  position: relative;
  overflow: hidden;
}

.card:hover {
  transform: scale(1.02) translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary);
  background: var(--glass-heavy);
}

.card span {
  font-size: 15px;
  color: var(--color-primary);
  margin-top: 10px;
  text-decoration: underline;
  transition: color 0.3s ease;
}


/* 📱 Mobile Friendly */
@media (max-width: 600px) {
  .card-links {
    gap: 16px;
  }

  .card {
    font-size: 18px; /* 原本是 16px → 加大 */
    padding: 20px;
  }

  .suggestion-box p {
    font-size: 18px; /* 原本是 16px → 加大 */
  }

}

</style>

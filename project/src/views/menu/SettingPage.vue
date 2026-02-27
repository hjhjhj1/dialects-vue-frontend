<template>
  <div class="page-root">
  <h2 class="tabs-title">⚙️ 設置頁面</h2>
  <div class="settings-container">
    <div class="settings-section">
      <h3 class="section-title">主題設定</h3>
      <ThemeSwitcher />
    </div>
  </div>
  </div>
</template>

<style scoped>
.settings-container {
  position: absolute;
  top: 26dvh;
  left: 0;
  width: 100%;
  height: 74dvh;
  background: var(--bg-body);
  padding: 20px;
  overflow-y: auto;
  box-sizing: border-box;
}

.settings-section {
  max-width: 800px;
  margin: 0 auto;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-subtle);
}
</style>

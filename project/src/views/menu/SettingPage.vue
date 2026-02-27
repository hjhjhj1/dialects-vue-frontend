<template>
  <div class="page-root">
    <h2 class="tabs-title">⚙️ 設置頁面</h2>
    
    <div class="settings-container">
      <ThemeSettings />
    </div>
  </div>
</template>

<script setup>
import ThemeSettings from '@/components/settings/ThemeSettings.vue'
</script>

<style scoped>
.page-root {
  min-height: 100vh;
  padding: 20px;
  box-sizing: border-box;
}

.settings-container {
  max-width: 900px;
  margin: 0 auto;
  background: var(--glass-medium);
  backdrop-filter: blur(40px) saturate(180%);
  border-radius: var(--radius-xl);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

@media (max-width: 600px) {
  .page-root {
    padding: 12px;
  }
}
</style>

<!-- src/components/theme/ThemeToggle.vue -->
<template>
  <button
    class="theme-quick-toggle"
    :class="{ 'is-dark': isDarkMode }"
    @click="handleToggle"
    :title="isDarkMode ? '切换到浅色主题' : '切换到深色主题'"
  >
    <span class="toggle-icon">{{ isDarkMode ? '☀️' : '🌙' }}</span>
    <span class="toggle-text">{{ isDarkMode ? '浅色' : '深色' }}</span>
  </button>
</template>

<script>
import { computed } from 'vue'
import { themeStore, isDarkMode, toggleTheme } from '../../utils/theme.js'

export default {
  name: 'ThemeToggle',
  setup() {
    const handleToggle = () => {
      toggleTheme()
    }

    return {
      isDarkMode,
      handleToggle
    }
  }
}
</script>

<style scoped>
.theme-quick-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-full);
  border: 1px solid var(--glass-border);
  background: var(--glass-light);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--text-primary);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.theme-quick-toggle:hover {
  background: var(--glass-medium);
  border-color: var(--color-primary-border);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.toggle-icon {
  font-size: 16px;
  transition: transform 0.3s ease;
}

.theme-quick-toggle:hover .toggle-icon {
  transform: rotate(15deg);
}

.toggle-text {
  font-weight: 500;
}

/* 深色模式样式 */
.theme-quick-toggle.is-dark {
  background: var(--glass-medium);
}

.theme-quick-toggle.is-dark:hover {
  background: var(--glass-medium2);
}
</style>

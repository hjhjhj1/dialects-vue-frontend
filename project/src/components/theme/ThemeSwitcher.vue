<!-- src/components/theme/ThemeSwitcher.vue -->
<template>
  <div class="theme-switcher">
    <!-- 主题切换按钮 -->
    <button
      class="theme-toggle-btn"
      @click="togglePanel"
      :title="currentThemeLabel"
    >
      <span class="theme-icon">{{ currentThemeIcon }}</span>
    </button>

    <!-- 主题选择面板 -->
    <Transition name="fade-scale">
      <div v-if="showPanel" ref="panelRef" class="theme-panel">
        <div class="theme-panel-header">
          <h3>主题设置</h3>
          <button class="close-btn" @click="closePanel">×</button>
        </div>

        <div class="theme-panel-content">
          <!-- 预设主题选择 -->
          <div class="theme-section">
            <h4>预设主题</h4>
            <div class="theme-options">
              <button
                v-for="theme in availableThemes"
                :key="theme.value"
                class="theme-option"
                :class="{ active: currentMode === theme.value }"
                @click="selectTheme(theme.value)"
              >
                <span class="option-icon">{{ theme.icon }}</span>
                <span class="option-label">{{ theme.label }}</span>
                <span v-if="currentMode === theme.value" class="check-mark">✓</span>
              </button>
            </div>
          </div>

          <!-- 自定义主题设置 -->
          <div class="theme-section custom-section">
            <h4>自定义颜色</h4>
            <p class="custom-hint">调整颜色后点击保存</p>
            <div class="color-options">
              <div
                v-for="color in customizableColors"
                :key="color.key"
                class="color-option"
              >
                <label :for="color.key">{{ color.label }}</label>
                <div class="color-input-wrapper">
                  <input
                    :id="color.key"
                    type="color"
                    :value="getColorValue(color.key, color.default)"
                    @input="(e) => updateCustomColor(color.key, e.target.value)"
                  />
                  <span class="color-value">{{ getColorValue(color.key, color.default) }}</span>
                </div>
              </div>
            </div>
            <div class="custom-actions">
              <button class="reset-btn" @click="resetCustomColors">
                重置
              </button>
              <button 
                class="save-btn" 
                @click="saveCustomColors"
                :disabled="Object.keys(editingColors).length === 0"
              >
                保存
              </button>
            </div>
          </div>

          <!-- 快捷操作 -->
          <div class="theme-section quick-actions">
            <h4>快捷操作</h4>
            <button class="quick-btn" @click="toggleTheme">
              <span>{{ isDarkMode ? '☀️' : '🌙' }}</span>
              切换到{{ isDarkMode ? '浅色' : '深色' }}主题
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script>
import { ref, computed, nextTick, onMounted } from 'vue'
import {
  themeStore,
  currentTheme,
  isDarkMode,
  ThemeMode,
  setTheme,
  toggleTheme,
  setCustomTheme,
  resetCustomTheme,
  getAvailableThemes,
  getCustomizableColors,
  CUSTOM_THEME_KEY
} from '../../utils/theme.js'

export default {
  name: 'ThemeSwitcher',
  setup() {
    const showPanel = ref(false)
    const panelRef = ref(null)
    const availableThemes = getAvailableThemes()
    const customizableColors = getCustomizableColors()
    
    // 本地编辑状态
    const editingColors = ref({})

    const currentMode = computed(() => themeStore.currentMode)

    const currentThemeLabel = computed(() => {
      const theme = availableThemes.find(t => t.value === currentMode.value)
      return theme ? theme.label : '主题设置'
    })

    const currentThemeIcon = computed(() => {
      const theme = availableThemes.find(t => t.value === currentMode.value)
      return theme ? theme.icon : '🎨'
    })

    // 处理点击外部关闭面板
    const handleClickOutside = (event) => {
      if (panelRef.value && !panelRef.value.contains(event.target)) {
        // 检查是否点击了切换按钮
        const toggleBtn = event.target.closest('.theme-toggle-btn')
        if (!toggleBtn) {
          showPanel.value = false
        }
      }
    }

    const togglePanel = () => {
      showPanel.value = !showPanel.value
      if (showPanel.value) {
        // 延迟绑定点击外部事件，避免当前点击事件立即触发关闭
        nextTick(() => {
          setTimeout(() => {
            document.addEventListener('click', handleClickOutside)
          }, 0)
        })
      } else {
        document.removeEventListener('click', handleClickOutside)
      }
    }

    const closePanel = () => {
      showPanel.value = false
      document.removeEventListener('click', handleClickOutside)
    }

    // 加载已保存的自定义颜色
    const loadSavedColors = () => {
      try {
        const saved = localStorage.getItem(CUSTOM_THEME_KEY)
        if (saved) {
          editingColors.value = JSON.parse(saved)
        }
      } catch (e) {
        console.warn('无法加载自定义主题:', e)
      }
    }

    const selectTheme = (mode) => {
      if (mode === ThemeMode.CUSTOM && Object.keys(editingColors.value).length > 0) {
        // 切换到自定义主题时应用保存的颜色
        setCustomTheme(editingColors.value)
      } else {
        setTheme(mode)
      }
    }

    const getColorValue = (key, defaultValue) => {
      return editingColors.value[key] || themeStore.customColors[key] || defaultValue
    }

    // 更新本地编辑状态（不立即应用）
    const updateCustomColor = (key, value) => {
      editingColors.value = { ...editingColors.value, [key]: value }
    }

    // 保存自定义颜色
    const saveCustomColors = () => {
      if (Object.keys(editingColors.value).length === 0) return
      setCustomTheme(editingColors.value)
    }

    const resetCustomColors = () => {
      editingColors.value = {}
      resetCustomTheme()
    }

    onMounted(() => {
      loadSavedColors()
    })

    return {
      showPanel,
      panelRef,
      currentMode,
      currentThemeLabel,
      currentThemeIcon,
      availableThemes,
      customizableColors,
      editingColors,
      isDarkMode,
      ThemeMode,
      togglePanel,
      closePanel,
      selectTheme,
      toggleTheme,
      getColorValue,
      updateCustomColor,
      saveCustomColors,
      resetCustomColors
    }
  }
}
</script>

<style scoped>
.theme-switcher {
  position: relative;
  display: inline-block;
}

/* 主题切换按钮 */
.theme-toggle-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--glass-medium);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-sm);
}

.theme-toggle-btn:hover {
  background: var(--glass-medium2);
  transform: scale(1.05);
  box-shadow: var(--shadow-md);
}

.theme-icon {
  font-size: 20px;
}

/* 主题面板 */
.theme-panel {
  position: absolute;
  top: 50px;
  right: 0;
  width: 320px;
  background: var(--glass-heavy);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-xl);
  z-index: 1000;
  overflow: hidden;
}

.theme-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-light);
}

.theme-panel-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.theme-panel-content {
  padding: 16px;
  max-height: 500px;
  overflow-y: auto;
}

/* 主题区块 */
.theme-section {
  margin-bottom: 20px;
}

.theme-section:last-child {
  margin-bottom: 0;
}

.theme-section h4 {
  margin: 0 0 12px 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* 主题选项 */
.theme-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.theme-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: var(--glass-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-option:hover {
  background: var(--glass-medium);
  border-color: var(--border-light);
}

.theme-option.active {
  background: var(--color-primary-light);
  border-color: var(--color-primary-border);
}

.option-icon {
  font-size: 20px;
}

.option-label {
  flex: 1;
  font-size: 14px;
  color: var(--text-primary);
}

.check-mark {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--color-primary);
  color: white;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 自定义颜色区域 */
.custom-section {
  padding-top: 16px;
  border-top: 1px solid var(--border-light);
}

.color-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.color-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.color-option label {
  font-size: 14px;
  color: var(--text-primary);
}

.color-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color-input-wrapper input[type="color"] {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  background: transparent;
}

.color-value {
  font-size: 12px;
  color: var(--text-secondary);
  font-family: monospace;
  min-width: 70px;
}

.custom-hint {
  font-size: 12px;
  color: var(--text-secondary);
  margin: -8px 0 12px 0;
}

.custom-actions {
  display: flex;
  gap: 8px;
  margin-top: 16px;
}

.reset-btn,
.save-btn {
  flex: 1;
  padding: 10px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.reset-btn {
  background: var(--glass-light);
  color: var(--text-secondary);
}

.reset-btn:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
  border-color: var(--color-error-border);
}

.save-btn {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.save-btn:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.save-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 快捷操作 */
.quick-actions {
  padding-top: 16px;
  border-top: 1px solid var(--border-light);
}

.quick-btn {
  width: 100%;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  background: var(--glass-light);
  color: var(--text-primary);
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;
}

.quick-btn:hover {
  background: var(--glass-medium);
  border-color: var(--color-primary-border);
}

/* 过渡动画 */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.2s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

/* 滚动条样式 */
.theme-panel-content::-webkit-scrollbar {
  width: 6px;
}

.theme-panel-content::-webkit-scrollbar-track {
  background: transparent;
}

.theme-panel-content::-webkit-scrollbar-thumb {
  background: var(--border-gray);
  border-radius: 3px;
}

.theme-panel-content::-webkit-scrollbar-thumb:hover {
  background: var(--text-muted);
}
</style>

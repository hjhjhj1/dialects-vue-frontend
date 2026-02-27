<template>
  <div class="page-root">
    <h2 class="tabs-title">⚙️ 設置頁面</h2>
    
    <div class="settings-container">
      <!-- 主题设置卡片 -->
      <div class="settings-card">
        <div class="card-header">
          <span class="card-icon">🎨</span>
          <h3>主题设置</h3>
        </div>
        
        <div class="card-content">
          <!-- 当前主题显示 -->
          <div class="current-theme">
            <span class="label">当前主题:</span>
            <span class="theme-badge">
              <span class="badge-icon">{{ currentThemeIcon }}</span>
              <span class="badge-text">{{ currentThemeLabel }}</span>
            </span>
          </div>

          <!-- 预设主题选择 -->
          <div class="theme-section">
            <h4>选择预设主题</h4>
            <div class="theme-grid">
              <button
                v-for="theme in availableThemes"
                :key="theme.value"
                class="theme-card"
                :class="{ active: currentMode === theme.value }"
                @click="selectTheme(theme.value)"
              >
                <span class="theme-preview" :class="`preview-${theme.value}`">
                  <span class="preview-icon">{{ theme.icon }}</span>
                </span>
                <span class="theme-name">{{ theme.label }}</span>
                <span v-if="currentMode === theme.value" class="active-indicator">✓</span>
              </button>
            </div>
          </div>

          <!-- 自定义主题设置 -->
          <div class="custom-theme-section">
            <h4>自定义颜色</h4>
            <p class="section-desc">调整以下颜色配置，保存后将作为自定义主题</p>
            <div class="color-grid">
              <div
                v-for="color in customizableColors"
                :key="color.key"
                class="color-picker-item"
              >
                <label :for="`color-${color.key}`">{{ color.label }}</label>
                <div class="color-input-group">
                  <input
                    :id="`color-${color.key}`"
                    type="color"
                    :value="localCustomColors[color.key] || color.default"
                    @input="(e) => updateLocalColor(color.key, e.target.value)"
                  />
                  <input
                    type="text"
                    :value="localCustomColors[color.key] || color.default"
                    @change="(e) => updateLocalColor(color.key, e.target.value)"
                    class="color-text-input"
                  />
                </div>
              </div>
            </div>
            
            <div class="custom-actions">
              <button class="btn-secondary" @click="resetLocalColors">
                重置
              </button>
              <button class="btn-primary" @click="saveCustomColors" :disabled="!hasColorChanges">
                保存自定义主题
              </button>
            </div>
          </div>

          <!-- 快捷切换 -->
          <div class="quick-toggle-section">
            <h4>快捷切换</h4>
            <button class="quick-toggle-btn" @click="toggleTheme">
              <span class="toggle-icon">{{ isDarkMode ? '☀️' : '🌙' }}</span>
              <span class="toggle-label">
                切换到{{ isDarkMode ? '浅色' : '深色' }}主题
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- 其他设置卡片 -->
      <div class="settings-card">
        <div class="card-header">
          <span class="card-icon">🔔</span>
          <h3>通知设置</h3>
        </div>
        <div class="card-content">
          <div class="setting-item">
            <span>启用通知</span>
            <label class="switch">
              <input type="checkbox" v-model="settings.notifications" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <!-- 关于卡片 -->
      <div class="settings-card">
        <div class="card-header">
          <span class="card-icon">ℹ️</span>
          <h3>关于</h3>
        </div>
        <div class="card-content">
          <div class="about-info">
            <p><strong>版本:</strong> 1.0.0</p>
            <p><strong>构建时间:</strong> {{ buildDate }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, reactive, onMounted } from 'vue'
import {
  themeStore,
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
  name: 'SettingPage',
  setup() {
    const availableThemes = getAvailableThemes()
    const customizableColors = getCustomizableColors()
    
    const settings = reactive({
      notifications: true
    })

    // 本地自定义颜色状态（用于编辑）
    const localCustomColors = ref({})

    const currentMode = computed(() => themeStore.currentMode)

    const currentThemeLabel = computed(() => {
      const theme = availableThemes.find(t => t.value === currentMode.value)
      return theme ? theme.label : '默认主题'
    })

    const currentThemeIcon = computed(() => {
      const theme = availableThemes.find(t => t.value === currentMode.value)
      return theme ? theme.icon : '🎨'
    })

    const buildDate = computed(() => {
      return new Date().toLocaleDateString('zh-CN')
    })

    // 检查是否有颜色变化
    const hasColorChanges = computed(() => {
      return Object.keys(localCustomColors.value).length > 0
    })

    // 从 localStorage 加载已保存的自定义颜色
    const loadSavedCustomColors = () => {
      try {
        const saved = localStorage.getItem(CUSTOM_THEME_KEY)
        if (saved) {
          localCustomColors.value = JSON.parse(saved)
        }
      } catch (e) {
        console.warn('无法加载自定义主题:', e)
      }
    }

    const selectTheme = (mode) => {
      setTheme(mode)
    }

    const getColorValue = (key, defaultValue) => {
      return themeStore.customColors[key] || defaultValue
    }

    // 更新本地颜色（不立即应用）
    const updateLocalColor = (key, value) => {
      localCustomColors.value = { ...localCustomColors.value, [key]: value }
    }

    // 保存自定义颜色到 localStorage 并应用
    const saveCustomColors = () => {
      if (Object.keys(localCustomColors.value).length === 0) return
      
      // 保存到 store 并应用
      setCustomTheme(localCustomColors.value)
      
      // 显示成功提示
      showSaveSuccess()
    }

    // 重置本地颜色编辑
    const resetLocalColors = () => {
      localCustomColors.value = {}
      // 同时清除已保存的自定义主题
      resetCustomTheme()
    }

    // 显示保存成功提示
    const showSaveSuccess = () => {
      const btn = document.querySelector('.btn-primary')
      if (btn) {
        const originalText = btn.textContent
        btn.textContent = '✓ 已保存'
        btn.style.background = 'var(--color-success)'
        setTimeout(() => {
          btn.textContent = originalText
          btn.style.background = ''
        }, 1500)
      }
    }

    // 应用自定义主题（切换到自定义模式）
    const applyCustomTheme = () => {
      setTheme(ThemeMode.CUSTOM)
    }

    onMounted(() => {
      loadSavedCustomColors()
    })

    return {
      settings,
      currentMode,
      currentThemeLabel,
      currentThemeIcon,
      availableThemes,
      customizableColors,
      localCustomColors,
      hasColorChanges,
      isDarkMode,
      ThemeMode,
      buildDate,
      selectTheme,
      toggleTheme,
      getColorValue,
      updateLocalColor,
      saveCustomColors,
      resetLocalColors,
      applyCustomTheme
    }
  }
}
</script>

<style scoped>
.page-root {
  min-height: 100%;
  padding: 20px;
}

.settings-container {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.settings-card {
  background: var(--glass-medium);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--glass-border);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: var(--glass-light);
  border-bottom: 1px solid var(--border-light);
}

.card-icon {
  font-size: 24px;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.card-content {
  padding: 20px;
}

/* 当前主题显示 */
.current-theme {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding: 12px 16px;
  background: var(--glass-light);
  border-radius: var(--radius-md);
}

.current-theme .label {
  color: var(--text-secondary);
  font-size: 14px;
}

.theme-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: var(--color-primary-light);
  border-radius: var(--radius-full);
  border: 1px solid var(--color-primary-border);
}

.badge-icon {
  font-size: 16px;
}

.badge-text {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-primary);
}

/* 主题区块 */
.theme-section {
  margin-bottom: 24px;
}

.theme-section h4,
.custom-theme-section h4,
.quick-toggle-section h4 {
  margin: 0 0 16px 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* 主题网格 */
.theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}

.theme-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  background: var(--glass-light);
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.theme-card:hover {
  background: var(--glass-medium);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.theme-card.active {
  border-color: var(--color-primary);
  background: var(--color-primary-light);
}

.theme-preview {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.preview-light {
  background: linear-gradient(135deg, #e0e6f6, #ffffff);
}

.preview-dark {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
}

.preview-custom {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.theme-name {
  font-size: 13px;
  color: var(--text-primary);
  font-weight: 500;
}

.active-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 自定义主题区域 */
.custom-theme-section {
  margin-bottom: 24px;
  padding: 20px;
  background: var(--glass-light);
  border-radius: var(--radius-md);
}

.section-desc {
  margin: -8px 0 16px 0;
  font-size: 13px;
  color: var(--text-secondary);
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.color-picker-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.color-picker-item label {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

.color-input-group {
  display: flex;
  gap: 8px;
}

.color-input-group input[type="color"] {
  width: 40px;
  height: 36px;
  border: 1px solid var(--border-gray);
  border-radius: var(--radius-sm);
  cursor: pointer;
  background: transparent;
}

.color-text-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid var(--border-gray);
  border-radius: var(--radius-sm);
  background: var(--bg-white);
  color: var(--text-primary);
  font-size: 13px;
  font-family: monospace;
}

.custom-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.btn-secondary,
.btn-primary {
  padding: 10px 20px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary {
  background: var(--glass-light);
  border: 1px solid var(--border-gray);
  color: var(--text-secondary);
}

.btn-secondary:hover {
  background: var(--glass-medium);
  color: var(--text-primary);
}

.btn-primary {
  background: var(--color-primary);
  border: 1px solid var(--color-primary);
  color: white;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 快捷切换 */
.quick-toggle-section {
  padding-top: 20px;
  border-top: 1px solid var(--border-light);
}

.quick-toggle-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 14px 20px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  background: var(--glass-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.quick-toggle-btn:hover {
  background: var(--glass-medium);
  border-color: var(--color-primary-border);
}

.toggle-icon {
  font-size: 24px;
}

.toggle-label {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

/* 设置项 */
.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  color: var(--text-primary);
}

/* 开关样式 */
.switch {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--border-gray);
  transition: 0.3s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: var(--color-primary);
}

input:checked + .slider:before {
  transform: translateX(24px);
}

/* 关于信息 */
.about-info {
  color: var(--text-secondary);
}

.about-info p {
  margin: 8px 0;
  font-size: 14px;
}

/* 响应式 */
@media (max-width: 600px) {
  .theme-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .color-grid {
    grid-template-columns: 1fr;
  }
  
  .custom-actions {
    flex-direction: column;
  }
  
  .btn-secondary,
  .btn-primary {
    width: 100%;
  }
}
</style>

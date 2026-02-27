<template>
  <div class="theme-settings">
    <h3 class="settings-title">🎨 主题设置</h3>
    
    <div class="theme-modes">
      <div class="theme-mode-section">
        <h4 class="section-title">预设主题</h4>
        <div class="theme-cards">
          <div 
            v-for="theme in presetThemes" 
            :key="theme.mode"
            class="theme-card"
            :class="{ active: themeStore.currentMode === theme.mode }"
            @click="handlePresetClick(theme.mode)"
          >
            <div class="theme-preview" :style="getPreviewStyle(theme)">
              <div class="preview-header" :style="{ background: theme.colors.primary }"></div>
              <div class="preview-body">
                <div class="preview-text" :style="{ background: theme.colors.textPrimary }"></div>
                <div class="preview-text short" :style="{ background: theme.colors.textSecondary }"></div>
              </div>
            </div>
            <span class="theme-name">{{ theme.name }}</span>
            <span v-if="themeStore.currentMode === theme.mode" class="check-icon">✓</span>
          </div>
          
          <div 
            class="theme-card custom-card"
            :class="{ active: themeStore.currentMode === THEME_MODES.CUSTOM }"
            @click="handleCustomClick"
          >
            <div class="theme-preview custom-preview">
              <div class="custom-colors">
                <div class="custom-color" :style="{ background: themeStore.customTheme.colors.primary }"></div>
                <div class="custom-color" :style="{ background: themeStore.customTheme.colors.background }"></div>
                <div class="custom-color" :style="{ background: themeStore.customTheme.colors.surface }"></div>
              </div>
            </div>
            <span class="theme-name">自定义</span>
            <span v-if="themeStore.currentMode === THEME_MODES.CUSTOM" class="check-icon">✓</span>
          </div>
        </div>
      </div>
      
      <div class="theme-mode-section custom-section">
        <div class="section-header">
          <h4 class="section-title">自定义配色</h4>
          <button 
            class="reset-btn"
            @click="handleResetCustom"
          >
            重置默认
          </button>
        </div>
        
        <div class="custom-theme-panel">
          <div class="color-grid">
            <div 
              v-for="(value, key) in editableColors" 
              :key="key"
              class="color-item"
            >
              <label class="color-label">{{ colorLabels[key] }}</label>
              <div class="color-input-wrapper">
                <input 
                  type="color" 
                  :value="value"
                  @input="handleColorChange(key, $event.target.value)"
                  class="color-picker"
                />
                <input 
                  type="text" 
                  :value="value"
                  @input="handleColorChange(key, $event.target.value)"
                  class="color-text"
                  placeholder="#000000"
                />
              </div>
            </div>
          </div>
          
          <div class="custom-actions">
            <button 
              class="apply-custom-btn"
              :class="{ applied: themeStore.currentMode === THEME_MODES.CUSTOM }"
              @click="applyCustomTheme"
            >
              {{ themeStore.currentMode === THEME_MODES.CUSTOM ? '✓ 当前已应用' : '应用自定义主题' }}
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="theme-info">
      <p class="info-text">
        <span class="info-icon">💡</span>
        主题偏好将自动保存到本地存储，下次访问时自动应用。
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { 
  themeStore, 
  setTheme, 
  updateCustomTheme, 
  resetCustomTheme, 
  THEME_MODES,
  defaultLightTheme,
  defaultDarkTheme
} from '@/utils/themeStore.js'

const presetThemes = [defaultLightTheme, defaultDarkTheme]

const editableColors = computed(() => themeStore.customTheme.colors)

const colorLabels = {
  primary: '主色调',
  primaryHover: '主色调悬停',
  background: '背景色',
  surface: '表面色',
  textPrimary: '主要文字',
  textSecondary: '次要文字',
  border: '边框颜色',
  cardBg: '卡片背景',
  glassBg: '玻璃效果'
}

function getPreviewStyle(theme) {
  return {
    background: theme.colors.background,
    borderColor: theme.colors.border
  }
}

function handlePresetClick(mode) {
  setTheme(mode)
}

function handleCustomClick() {
  setTheme(THEME_MODES.CUSTOM)
}

function handleColorChange(key, value) {
  updateCustomTheme({ [key]: value })
}

function handleResetCustom() {
  resetCustomTheme()
}

function applyCustomTheme() {
  setTheme(THEME_MODES.CUSTOM)
}
</script>

<style scoped>
.theme-settings {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.settings-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 24px;
  color: var(--text-primary);
}

.theme-modes {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.theme-mode-section {
  background: var(--glass-medium);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  padding: 20px;
  border: 1px solid var(--border-medium);
}

.section-title {
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header .section-title {
  margin-bottom: 0;
}

.reset-btn {
  padding: 6px 12px;
  font-size: 0.85rem;
  background: var(--bg-hover-medium);
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
}

.reset-btn:hover {
  background: var(--bg-hover-strong);
  color: var(--text-primary);
}

.theme-cards {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.theme-card {
  position: relative;
  flex: 1;
  min-width: 120px;
  max-width: 160px;
  padding: 12px;
  border-radius: var(--radius-md);
  background: var(--bg-white);
  border: 2px solid var(--border-medium);
  cursor: pointer;
  transition: all 0.3s ease;
}

.theme-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.theme-card.active {
  border-color: var(--color-primary);
  background: var(--color-primary-light);
}

.theme-preview {
  width: 100%;
  height: 80px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--border-light);
}

.preview-header {
  height: 24px;
  width: 100%;
}

.preview-body {
  padding: 8px;
}

.preview-text {
  height: 8px;
  border-radius: 4px;
  margin-bottom: 6px;
  width: 80%;
}

.preview-text.short {
  width: 50%;
  margin-bottom: 0;
}

.custom-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f0f0f0, #e0e0e0);
}

.custom-colors {
  display: flex;
  gap: 4px;
}

.custom-color {
  width: 20px;
  height: 40px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.theme-name {
  display: block;
  margin-top: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
  text-align: center;
}

.check-icon {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.custom-theme-panel {
  opacity: 1;
  transition: all 0.3s ease;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.color-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.color-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.color-input-wrapper {
  display: flex;
  gap: 8px;
  align-items: center;
}

.color-picker {
  width: 40px;
  height: 32px;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  padding: 0;
  background: transparent;
}

.color-picker::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.color-picker::-webkit-color-swatch {
  border-radius: 4px;
  border: 1px solid var(--border-medium);
}

.color-text {
  flex: 1;
  padding: 6px 10px;
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  font-family: monospace;
  background: var(--bg-white);
  color: var(--text-primary);
  transition: all 0.2s;
}

.color-text:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-light);
}

.custom-actions {
  display: flex;
  justify-content: center;
}

.apply-custom-btn {
  width: 100%;
  max-width: 300px;
  padding: 12px 24px;
  background: var(--color-gradient);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.apply-custom-btn:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 16px rgba(0, 122, 255, 0.3);
}

.apply-custom-btn.applied {
  background: var(--color-success);
}

.theme-info {
  margin-top: 24px;
  padding: 12px 16px;
  background: var(--color-primary-light);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-primary-border);
}

.info-text {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin: 0;
}

.info-icon {
  font-size: 1.1rem;
}

@media (max-width: 600px) {
  .theme-settings {
    padding: 16px;
  }
  
  .theme-cards {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .theme-card {
    min-width: calc(50% - 8px);
    max-width: calc(50% - 8px);
  }
  
  .color-grid {
    grid-template-columns: 1fr;
  }
}
</style>

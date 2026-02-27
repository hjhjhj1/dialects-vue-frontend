<template>
  <div class="theme-switcher">
    <div class="theme-section">
      <h3 class="theme-section-title">默认主题</h3>
      <div class="theme-grid">
        <div
          v-for="theme in defaultThemesList"
          :key="theme.key"
          class="theme-option"
          :class="{ active: currentThemeKey === theme.key }"
          @click="selectTheme(theme.key)"
        >
          <div class="theme-preview" :style="getPreviewStyle(theme)">
            <div class="preview-bg"></div>
            <div class="preview-card"></div>
            <div class="preview-accent"></div>
          </div>
          <span class="theme-name">{{ theme.name }}</span>
          <div v-if="currentThemeKey === theme.key" class="active-check">✓</div>
        </div>
      </div>
    </div>

    <div class="theme-section">
      <h3 class="theme-section-title">预设主题</h3>
      <div class="theme-grid preset-grid">
        <div
          v-for="theme in presetThemesList"
          :key="theme.key"
          class="theme-option"
          :class="{ active: currentThemeKey === theme.key }"
          @click="selectTheme(theme.key)"
        >
          <div class="theme-preview" :style="getPreviewStyle(theme)">
            <div class="preview-bg"></div>
            <div class="preview-card"></div>
            <div class="preview-accent"></div>
          </div>
          <span class="theme-name">{{ theme.name }}</span>
          <div v-if="currentThemeKey === theme.key" class="active-check">✓</div>
        </div>
      </div>
    </div>

    <div class="theme-section">
      <h3 class="theme-section-title">自定义主题</h3>
      <button class="custom-theme-btn" @click="showCustomizer = !showCustomizer">
        {{ showCustomizer ? '收起自定义' : '创建自定义主题' }}
      </button>

      <div v-if="showCustomizer" class="custom-theme-panel">
        <div class="custom-color-grid">
          <div class="color-input-group">
            <label>主色调</label>
            <input type="color" v-model="customColors.primary" />
            <span class="color-value">{{ customColors.primary }}</span>
          </div>
          <div class="color-input-group">
            <label>背景色</label>
            <input type="color" v-model="customColors.background" />
            <span class="color-value">{{ customColors.background }}</span>
          </div>
          <div class="color-input-group">
            <label>卡片背景</label>
            <input type="color" v-model="customColors.backgroundCard" />
            <span class="color-value">{{ customColors.backgroundCard }}</span>
          </div>
          <div class="color-input-group">
            <label>文字主色</label>
            <input type="color" v-model="customColors.textPrimary" />
            <span class="color-value">{{ customColors.textPrimary }}</span>
          </div>
          <div class="color-input-group">
            <label>文字副色</label>
            <input type="color" v-model="customColors.textSecondary" />
            <span class="color-value">{{ customColors.textSecondary }}</span>
          </div>
          <div class="color-input-group">
            <label>错误色</label>
            <input type="color" v-model="customColors.error" />
            <span class="color-value">{{ customColors.error }}</span>
          </div>
          <div class="color-input-group">
            <label>成功色</label>
            <input type="color" v-model="customColors.success" />
            <span class="color-value">{{ customColors.success }}</span>
          </div>
          <div class="color-input-group">
            <label>警告色</label>
            <input type="color" v-model="customColors.warning" />
            <span class="color-value">{{ customColors.warning }}</span>
          </div>
        </div>
        <div class="custom-theme-actions">
          <button class="apply-custom-btn" @click="applyCustomTheme">
            应用自定义主题
          </button>
          <button class="reset-btn" @click="resetToDefaultTheme">
            重置为默认
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../../composables/useTheme.js'
import { defaultThemes, presetThemes } from '../../config/themes.js'

const { currentThemeKey, setTheme, setCustomTheme, resetToDefault } = useTheme()

const showCustomizer = ref(false)

const customColors = ref({
  primary: '#007aff',
  background: '#e0e6f6',
  backgroundCard: '#ffffff',
  textPrimary: '#1d1d1f',
  textSecondary: '#86868b',
  error: '#ff3b30',
  success: '#28a745',
  warning: '#ffc107'
})

const defaultThemesList = computed(() => [
  { key: 'light', ...defaultThemes.light, mode: 'light' },
  { key: 'dark', ...defaultThemes.dark, mode: 'dark' }
])

const presetThemesList = computed(() => {
  return Object.entries(presetThemes).map(([key, theme]) => ({
    key,
    ...theme
  }))
})

function selectTheme(themeKey) {
  setTheme(themeKey)
}

function hexToRgba(hex, alpha = 1) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function applyCustomTheme() {
  const colors = customColors.value
  const themeConfig = {
    name: '自定义主题',
    colors: {
      primary: colors.primary,
      primaryHover: adjustBrightness(colors.primary, -20),
      primaryLight: hexToRgba(colors.primary, 0.1),

      background: colors.background,
      backgroundCard: colors.backgroundCard,
      backgroundSecondary: blendColors(colors.background, colors.backgroundCard, 0.5),
      backgroundTertiary: blendColors(colors.background, colors.backgroundCard, 0.3),

      textPrimary: colors.textPrimary,
      textSecondary: colors.textSecondary,
      textTertiary: blendColors(colors.textPrimary, colors.textSecondary, 0.7),

      border: hexToRgba(colors.textPrimary, 0.1),
      borderLight: hexToRgba(colors.textPrimary, 0.05),

      glass: hexToRgba(colors.backgroundCard, 0.5),
      glassBorder: hexToRgba(colors.primary, 0.2),

      error: colors.error,
      errorBackground: hexToRgba(colors.error, 0.1),
      success: colors.success,
      warning: colors.warning
    }
  }
  setCustomTheme(themeConfig)
}

function adjustBrightness(hex, amount) {
  const r = Math.max(0, Math.min(255, parseInt(hex.slice(1, 3), 16) + amount))
  const g = Math.max(0, Math.min(255, parseInt(hex.slice(3, 5), 16) + amount))
  const b = Math.max(0, Math.min(255, parseInt(hex.slice(5, 7), 16) + amount))
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

function blendColors(hex1, hex2, ratio) {
  const r1 = parseInt(hex1.slice(1, 3), 16)
  const g1 = parseInt(hex1.slice(3, 5), 16)
  const b1 = parseInt(hex1.slice(5, 7), 16)
  const r2 = parseInt(hex2.slice(1, 3), 16)
  const g2 = parseInt(hex2.slice(3, 5), 16)
  const b2 = parseInt(hex2.slice(5, 7), 16)
  const r = Math.round(r1 * (1 - ratio) + r2 * ratio)
  const g = Math.round(g1 * (1 - ratio) + g2 * ratio)
  const b = Math.round(b1 * (1 - ratio) + b2 * ratio)
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

function resetToDefaultTheme() {
  resetToDefault()
  showCustomizer.value = false
}

function getPreviewStyle(theme) {
  const colors = theme.colors || defaultThemes.light.colors
  return {
    '--preview-bg': colors.background,
    '--preview-card': colors.backgroundCard,
    '--preview-accent': colors.primary
  }
}
</script>

<style scoped>
.theme-switcher {
  padding: 16px;
}

.theme-section {
  margin-bottom: 24px;
}

.theme-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
  padding-left: 4px;
}

.theme-grid,
.preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;
}

.preset-grid {
  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
}

.theme-option {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  border-radius: 12px;
  background: var(--glass-light);
  backdrop-filter: blur(10px);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-option:hover {
  background: var(--glass-medium);
  transform: translateY(-2px);
}

.theme-option.active {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-light);
}

.theme-preview {
  width: 60px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  border: 1px solid var(--border-light);
}

.preview-bg {
  position: absolute;
  inset: 0;
  background: var(--preview-bg);
}

.preview-card {
  position: absolute;
  bottom: 4px;
  left: 4px;
  right: 4px;
  height: 16px;
  background: var(--preview-card);
  border-radius: 4px;
}

.preview-accent {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 12px;
  height: 12px;
  background: var(--preview-accent);
  border-radius: 3px;
}

.theme-name {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-primary);
  text-align: center;
}

.active-check {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  background: var(--color-primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.custom-theme-btn {
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-primary);
  background: var(--color-primary-light);
  border: 2px dashed var(--color-primary);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.custom-theme-btn:hover {
  background: var(--color-primary-light3);
}

.custom-theme-panel {
  margin-top: 16px;
  padding: 16px;
  background: var(--glass-light);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid var(--border-light);
}

.custom-color-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.color-input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.color-input-group label {
  font-size: 12px;
  color: var(--text-secondary);
}

.color-input-group input[type="color"] {
  width: 100%;
  height: 40px;
  padding: 0;
  border: 2px solid var(--border-light);
  border-radius: 8px;
  cursor: pointer;
  background: transparent;
}

.color-input-group input[type="color"]::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.color-input-group input[type="color"]::-webkit-color-swatch {
  border-radius: 4px;
  border: none;
}

.color-value {
  font-size: 10px;
  font-family: monospace;
  color: var(--text-tertiary);
  text-transform: uppercase;
}

.custom-theme-actions {
  display: flex;
  gap: 12px;
}

.apply-custom-btn,
.reset-btn {
  flex: 1;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.apply-custom-btn {
  background: var(--color-primary);
  color: white;
}

.apply-custom-btn:hover {
  background: var(--color-primary-hover);
}

.reset-btn {
  background: var(--glass-medium);
  color: var(--text-primary);
  border: 1px solid var(--border-light);
}

.reset-btn:hover {
  background: var(--border-light);
}

@media (max-width: 480px) {
  .theme-grid,
  .preset-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .custom-color-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>

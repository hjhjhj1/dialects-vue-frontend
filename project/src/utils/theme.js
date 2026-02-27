// src/utils/theme.js
import { ref, reactive, computed, watch } from 'vue'

// ========================================
// 主题常量定义
// ========================================
export const THEME_KEY = 'user-theme-preference'
export const CUSTOM_THEME_KEY = 'user-custom-theme'

export const ThemeMode = {
  LIGHT: 'light',
  DARK: 'dark',
  CUSTOM: 'custom'
}

// ========================================
// 内置主题配置
// ========================================

// 浅色主题
export const lightTheme = {
  name: '浅色主题',
  mode: ThemeMode.LIGHT,
  colors: {
    // 主题色
    '--color-primary': '#007aff',
    '--color-primary-hover': '#005ecb',
    '--color-primary-light': 'rgba(0, 122, 255, 0.1)',
    '--color-primary-light2': 'rgba(0, 122, 255, 0.16)',
    '--color-primary-light3': 'rgba(0, 122, 255, 0.12)',
    '--color-primary-medium': 'rgba(0, 122, 255, 0.2)',
    '--color-primary-medium2': 'rgba(0, 122, 255, 0.5)',
    '--color-primary-border': 'rgba(0, 122, 255, 0.18)',
    '--color-primary-border2': 'rgba(0, 122, 255, 0.22)',
    '--color-primary-shadow': 'rgba(0, 122, 255, 0.2)',
    '--color-primary-shadow-light': 'rgba(0, 122, 255, 0.3)',
    '--color-gradient': 'linear-gradient(135deg, #6e00ff, #00c3ff)',

    // 自定义蓝色
    '--color-blue-custom': '#02469e',
    '--color-blue-custom-light': 'rgba(2, 70, 158, 0.1)',
    '--color-blue-custom-bg': '#f0f7ff',
    '--color-blue-dark': '#013173',
    '--color-blue-very-light': '#e6f0ff',
    '--color-blue-logo': '#005fd3',

    // 错误/警告色
    '--color-error': '#d32f2f',
    '--color-error-light': '#ff3b30',
    '--color-error-bg': 'rgba(255, 59, 48, 0.1)',
    '--color-error-border': 'rgba(255, 59, 48, 0.3)',

    // 成功色
    '--color-success': '#28a745',
    '--color-success-green': 'green',

    // 警告色
    '--color-warning': 'darkgoldenrod',

    // 文字颜色
    '--text-primary': '#1d1d1f',
    '--text-secondary': '#86868b',
    '--text-tertiary': '#666',
    '--text-muted': '#888',
    '--text-dark': '#333',
    '--text-dark-alpha': 'rgba(30, 30, 30, 0.88)',
    '--text-dark-medium': 'rgba(60, 60, 60, 0.85)',
    '--text-dark-light': 'rgba(20, 20, 20, 0.88)',
    '--text-dark-lighter': 'rgba(20, 20, 20, 0.75)',
    '--text-dark-lightest': 'rgba(25, 25, 25, 0.85)',
    '--text-medium': '#555',
    '--text-white': '#fff',
    '--text-gray': '#575757',
    '--color-text-primary': '#1d1d1f',
    '--color-text-secondary': '#86868b',

    // 背景色
    '--bg-body': '#e0e6f6',
    '--bg-white': '#ffffff',
    '--bg-light-gray': '#f9f9fb',
    '--bg-blue-hover': 'rgba(175, 217, 251, 0.8)',

    // 毛玻璃效果
    '--glass-light': 'rgba(255, 255, 255, 0.3)',
    '--glass-lighter': 'rgba(255, 255, 255, 0.4)',
    '--glass-lighter2': 'rgba(255, 255, 255, 0.42)',
    '--glass-lighter3': 'rgba(255, 255, 255, 0.8)',
    '--glass-medium': 'rgba(255, 255, 255, 0.5)',
    '--glass-medium2': 'rgba(255, 255, 255, 0.6)',
    '--glass-medium-strong': 'rgba(255, 255, 255, 0.7)',
    '--glass-heavy': 'rgba(255, 255, 255, 0.85)',
    '--glass-border': 'rgba(255, 255, 255, 0.5)',
    '--glass-border-strong': 'rgba(255, 255, 255, 0.6)',
    '--glass-very-light': 'rgba(255, 255, 255, 0.05)',
    '--glass-very-light2': 'rgba(255, 255, 255, 0.1)',
    '--glass-very-light3': 'rgba(255, 255, 255, 0.15)',
    '--glass-light2': 'rgba(255, 255, 255, 0.2)',
    '--glass-border-weak': 'rgba(255, 255, 255, 0.35)',

    // 玻璃效果渐变
    '--glass-gradient-soft': 'linear-gradient(145deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
    '--glass-gradient-medium': 'linear-gradient(145deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.3))',
    '--glass-gradient-nav': 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',

    // 边框颜色
    '--border-light': 'rgba(0, 0, 0, 0.05)',
    '--border-medium': 'rgba(0, 0, 0, 0.1)',
    '--border-gray': '#d1d1d6',
    '--border-gray-light': 'rgba(200, 200, 200, 0.5)',
    '--border-gray-lighter': 'rgba(200, 200, 200, 0.45)',
    '--border-gray-lightest': 'rgba(180, 180, 180, 0.25)',
    '--border-gray-light2': 'rgba(160, 160, 160, 0.25)',
    '--border-gray-medium': 'rgba(200, 200, 200, 0.3)',
    '--border-divider': '#eee',

    // 背景颜色 - 交互态
    '--bg-hover-light': 'rgba(0, 0, 0, 0.03)',
    '--bg-hover': 'rgba(0, 0, 0, 0.05)',
    '--bg-hover-medium': 'rgba(0, 0, 0, 0.06)',
    '--bg-hover-strong': 'rgba(0, 0, 0, 0.10)',
    '--bg-overlay': 'rgba(0, 0, 0, 0.3)',
    '--bg-overlay-dark': 'rgba(0, 0, 0, 0.5)',
    '--bg-overlay-light': 'rgba(0, 0, 0, 0.1)',
    '--bg-overlay-light2': 'rgba(0, 0, 0, 0.08)',
    '--bg-overlay-very-light': 'rgba(0, 0, 0, 0.25)',

    // 强调色
    '--color-accent-purple': '#6e00ff',
    '--color-accent-purple-light': 'rgba(110, 0, 255, 0.1)',

    // 阴影
    '--shadow-sm': '0 2px 8px rgba(0, 0, 0, 0.05)',
    '--shadow-sm2': '0 6px 18px rgba(0, 0, 0, 0.06)',
    '--shadow-md': '0 4px 16px rgba(0, 0, 0, 0.08)',
    '--shadow-md2': '0 10px 26px rgba(0, 0, 0, 0.10)',
    '--shadow-lg': '0 8px 32px rgba(0, 0, 0, 0.1)',
    '--shadow-lg2': '0 4px 12px rgba(0, 0, 0, 0.15)',
    '--shadow-xl': '0 18px 60px rgba(0, 0, 0, 0.18)',
    '--shadow-inset': 'inset 0 1px 2px rgba(0, 0, 0, 0.08)',
    '--shadow-glass': '0 6px 10px rgba(0, 0, 0, 0.1), 0 1px 4px rgba(0, 0, 0, 0.08)',
    '--shadow-glass-hover': '0 8px 12px rgba(0, 0, 0, 0.2)',
    '--shadow-glass-inset': 'inset 0 0 0.5px rgba(255, 255, 255, 0.3), 0 8px 32px rgba(0, 0, 0, 0.25), 0 0 0 0.5px rgba(255, 255, 255, 0.1)'
  }
}

// 深色主题
export const darkTheme = {
  name: '深色主题',
  mode: ThemeMode.DARK,
  colors: {
    // 主题色
    '--color-primary': '#0a84ff',
    '--color-primary-hover': '#409cff',
    '--color-primary-light': 'rgba(10, 132, 255, 0.15)',
    '--color-primary-light2': 'rgba(10, 132, 255, 0.2)',
    '--color-primary-light3': 'rgba(10, 132, 255, 0.15)',
    '--color-primary-medium': 'rgba(10, 132, 255, 0.25)',
    '--color-primary-medium2': 'rgba(10, 132, 255, 0.6)',
    '--color-primary-border': 'rgba(10, 132, 255, 0.25)',
    '--color-primary-border2': 'rgba(10, 132, 255, 0.3)',
    '--color-primary-shadow': 'rgba(10, 132, 255, 0.3)',
    '--color-primary-shadow-light': 'rgba(10, 132, 255, 0.4)',
    '--color-gradient': 'linear-gradient(135deg, #bf5af2, #5ac8fa)',

    // 自定义蓝色
    '--color-blue-custom': '#5ac8fa',
    '--color-blue-custom-light': 'rgba(90, 200, 250, 0.15)',
    '--color-blue-custom-bg': '#1a2a3a',
    '--color-blue-dark': '#8fbcff',
    '--color-blue-very-light': '#2a3a4a',
    '--color-blue-logo': '#0a84ff',

    // 错误/警告色
    '--color-error': '#ff453a',
    '--color-error-light': '#ff6b6b',
    '--color-error-bg': 'rgba(255, 69, 58, 0.15)',
    '--color-error-border': 'rgba(255, 69, 58, 0.4)',

    // 成功色
    '--color-success': '#32d74b',
    '--color-success-green': '#32d74b',

    // 警告色
    '--color-warning': '#ffd60a',

    // 文字颜色
    '--text-primary': '#ffffff',
    '--text-secondary': '#98989d',
    '--text-tertiary': '#a0a0a0',
    '--text-muted': '#666',
    '--text-dark': '#ffffff',
    '--text-dark-alpha': 'rgba(255, 255, 255, 0.9)',
    '--text-dark-medium': 'rgba(255, 255, 255, 0.85)',
    '--text-dark-light': 'rgba(255, 255, 255, 0.88)',
    '--text-dark-lighter': 'rgba(255, 255, 255, 0.75)',
    '--text-dark-lightest': 'rgba(255, 255, 255, 0.85)',
    '--text-medium': '#cccccc',
    '--text-white': '#ffffff',
    '--text-gray': '#8e8e93',
    '--color-text-primary': '#ffffff',
    '--color-text-secondary': '#98989d',

    // 背景色
    '--bg-body': '#0d0d0f',
    '--bg-white': '#1c1c1e',
    '--bg-light-gray': '#2c2c2e',
    '--bg-blue-hover': 'rgba(90, 200, 250, 0.2)',

    // 毛玻璃效果
    '--glass-light': 'rgba(30, 30, 30, 0.3)',
    '--glass-lighter': 'rgba(40, 40, 40, 0.4)',
    '--glass-lighter2': 'rgba(40, 40, 40, 0.42)',
    '--glass-lighter3': 'rgba(50, 50, 50, 0.8)',
    '--glass-medium': 'rgba(40, 40, 40, 0.5)',
    '--glass-medium2': 'rgba(50, 50, 50, 0.6)',
    '--glass-medium-strong': 'rgba(50, 50, 50, 0.7)',
    '--glass-heavy': 'rgba(30, 30, 30, 0.85)',
    '--glass-border': 'rgba(255, 255, 255, 0.1)',
    '--glass-border-strong': 'rgba(255, 255, 255, 0.15)',
    '--glass-very-light': 'rgba(255, 255, 255, 0.02)',
    '--glass-very-light2': 'rgba(255, 255, 255, 0.05)',
    '--glass-very-light3': 'rgba(255, 255, 255, 0.08)',
    '--glass-light2': 'rgba(255, 255, 255, 0.1)',
    '--glass-border-weak': 'rgba(255, 255, 255, 0.08)',

    // 玻璃效果渐变
    '--glass-gradient-soft': 'linear-gradient(145deg, rgba(40, 40, 40, 0.3), rgba(30, 30, 30, 0.2))',
    '--glass-gradient-medium': 'linear-gradient(145deg, rgba(50, 50, 50, 0.5), rgba(40, 40, 40, 0.4))',
    '--glass-gradient-nav': 'linear-gradient(135deg, rgba(40, 40, 40, 0.3), rgba(30, 30, 30, 0.2))',

    // 边框颜色
    '--border-light': 'rgba(255, 255, 255, 0.08)',
    '--border-medium': 'rgba(255, 255, 255, 0.12)',
    '--border-gray': '#3a3a3c',
    '--border-gray-light': 'rgba(255, 255, 255, 0.1)',
    '--border-gray-lighter': 'rgba(255, 255, 255, 0.08)',
    '--border-gray-lightest': 'rgba(255, 255, 255, 0.06)',
    '--border-gray-light2': 'rgba(255, 255, 255, 0.08)',
    '--border-gray-medium': 'rgba(255, 255, 255, 0.1)',
    '--border-divider': '#2c2c2e',

    // 背景颜色 - 交互态
    '--bg-hover-light': 'rgba(255, 255, 255, 0.05)',
    '--bg-hover': 'rgba(255, 255, 255, 0.08)',
    '--bg-hover-medium': 'rgba(255, 255, 255, 0.1)',
    '--bg-hover-strong': 'rgba(255, 255, 255, 0.15)',
    '--bg-overlay': 'rgba(0, 0, 0, 0.5)',
    '--bg-overlay-dark': 'rgba(0, 0, 0, 0.7)',
    '--bg-overlay-light': 'rgba(255, 255, 255, 0.1)',
    '--bg-overlay-light2': 'rgba(255, 255, 255, 0.08)',
    '--bg-overlay-very-light': 'rgba(0, 0, 0, 0.4)',

    // 强调色
    '--color-accent-purple': '#bf5af2',
    '--color-accent-purple-light': 'rgba(191, 90, 242, 0.15)',

    // 阴影
    '--shadow-sm': '0 2px 8px rgba(0, 0, 0, 0.3)',
    '--shadow-sm2': '0 6px 18px rgba(0, 0, 0, 0.35)',
    '--shadow-md': '0 4px 16px rgba(0, 0, 0, 0.4)',
    '--shadow-md2': '0 10px 26px rgba(0, 0, 0, 0.45)',
    '--shadow-lg': '0 8px 32px rgba(0, 0, 0, 0.5)',
    '--shadow-lg2': '0 4px 12px rgba(0, 0, 0, 0.5)',
    '--shadow-xl': '0 18px 60px rgba(0, 0, 0, 0.6)',
    '--shadow-inset': 'inset 0 1px 2px rgba(0, 0, 0, 0.3)',
    '--shadow-glass': '0 6px 10px rgba(0, 0, 0, 0.4), 0 1px 4px rgba(0, 0, 0, 0.3)',
    '--shadow-glass-hover': '0 8px 12px rgba(0, 0, 0, 0.5)',
    '--shadow-glass-inset': 'inset 0 0 0.5px rgba(255, 255, 255, 0.1), 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 0.5px rgba(255, 255, 255, 0.05)'
  }
}

// ========================================
// 主题状态管理
// ========================================
export const themeStore = reactive({
  currentMode: ThemeMode.LIGHT,
  customColors: {},
  isInitialized: false
})

// ========================================
// 计算属性
// ========================================
export const currentTheme = computed(() => {
  if (themeStore.currentMode === ThemeMode.DARK) {
    return darkTheme
  }
  if (themeStore.currentMode === ThemeMode.CUSTOM) {
    return {
      ...lightTheme,
      name: '自定义主题',
      mode: ThemeMode.CUSTOM,
      colors: { ...lightTheme.colors, ...themeStore.customColors }
    }
  }
  return lightTheme
})

export const isDarkMode = computed(() => themeStore.currentMode === ThemeMode.DARK)
export const isLightMode = computed(() => themeStore.currentMode === ThemeMode.LIGHT)
export const isCustomMode = computed(() => themeStore.currentMode === ThemeMode.CUSTOM)

// ========================================
// 本地存储操作
// ========================================
function saveThemePreference(mode) {
  try {
    localStorage.setItem(THEME_KEY, mode)
  } catch (e) {
    console.warn('无法保存主题偏好到 localStorage:', e)
  }
}

function loadThemePreference() {
  try {
    return localStorage.getItem(THEME_KEY)
  } catch (e) {
    console.warn('无法从 localStorage 读取主题偏好:', e)
    return null
  }
}

function saveCustomTheme(colors) {
  try {
    localStorage.setItem(CUSTOM_THEME_KEY, JSON.stringify(colors))
  } catch (e) {
    console.warn('无法保存自定义主题到 localStorage:', e)
  }
}

function loadCustomTheme() {
  try {
    const saved = localStorage.getItem(CUSTOM_THEME_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch (e) {
    console.warn('无法从 localStorage 读取自定义主题:', e)
    return {}
  }
}

// ========================================
// CSS 变量应用
// ========================================
function applyThemeToDOM(theme) {
  const root = document.documentElement
  Object.entries(theme.colors).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
}

// ========================================
// 主题切换函数
// ========================================
export function setTheme(mode) {
  if (!Object.values(ThemeMode).includes(mode)) {
    console.warn(`未知的主题模式: ${mode}`)
    return
  }

  themeStore.currentMode = mode
  saveThemePreference(mode)

  const theme = currentTheme.value
  applyThemeToDOM(theme)

  // 更新 body 的 class
  document.body.classList.remove('theme-light', 'theme-dark', 'theme-custom')
  document.body.classList.add(`theme-${mode}`)

  console.log(`🎨 主题已切换为: ${theme.name}`)
}

export function toggleTheme() {
  const newMode = isDarkMode.value ? ThemeMode.LIGHT : ThemeMode.DARK
  setTheme(newMode)
}

export function setCustomTheme(colors) {
  themeStore.customColors = { ...themeStore.customColors, ...colors }
  saveCustomTheme(themeStore.customColors)
  
  if (themeStore.currentMode !== ThemeMode.CUSTOM) {
    setTheme(ThemeMode.CUSTOM)
  } else {
    applyThemeToDOM(currentTheme.value)
  }
}

export function resetCustomTheme() {
  themeStore.customColors = {}
  saveCustomTheme({})
  setTheme(ThemeMode.LIGHT)
}

// ========================================
// 初始化主题
// ========================================
export function initTheme() {
  if (themeStore.isInitialized) return

  // 加载保存的主题偏好
  const savedMode = loadThemePreference()
  const savedCustomColors = loadCustomTheme()

  if (savedCustomColors && Object.keys(savedCustomColors).length > 0) {
    themeStore.customColors = savedCustomColors
  }

  // 设置初始主题
  if (savedMode && Object.values(ThemeMode).includes(savedMode)) {
    themeStore.currentMode = savedMode
  } else {
    // 检测系统偏好
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    themeStore.currentMode = prefersDark ? ThemeMode.DARK : ThemeMode.LIGHT
  }

  // 应用主题
  const theme = currentTheme.value
  applyThemeToDOM(theme)
  document.body.classList.add(`theme-${themeStore.currentMode}`)

  themeStore.isInitialized = true
  console.log(`🎨 主题系统已初始化，当前主题: ${theme.name}`)
}

// ========================================
// 监听系统主题变化
// ========================================
export function watchSystemThemeChange() {
  if (!window.matchMedia) return

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', (e) => {
    // 只有在用户没有手动设置过主题时才自动切换
    const savedMode = loadThemePreference()
    if (!savedMode) {
      const newMode = e.matches ? ThemeMode.DARK : ThemeMode.LIGHT
      setTheme(newMode)
    }
  })
}

// ========================================
// 获取可用的主题列表
// ========================================
export function getAvailableThemes() {
  return [
    { value: ThemeMode.LIGHT, label: '浅色主题', icon: '☀️' },
    { value: ThemeMode.DARK, label: '深色主题', icon: '🌙' },
    { value: ThemeMode.CUSTOM, label: '自定义主题', icon: '🎨' }
  ]
}

// ========================================
// 获取可自定义的颜色变量
// ========================================
export function getCustomizableColors() {
  return [
    { key: '--color-primary', label: '主题色', default: '#007aff' },
    { key: '--color-primary-hover', label: '主题色悬停', default: '#005ecb' },
    { key: '--bg-body', label: '页面背景', default: '#e0e6f6' },
    { key: '--bg-white', label: '卡片背景', default: '#ffffff' },
    { key: '--text-primary', label: '主要文字', default: '#1d1d1f' },
    { key: '--text-secondary', label: '次要文字', default: '#86868b' },
    { key: '--color-success', label: '成功色', default: '#28a745' },
    { key: '--color-error', label: '错误色', default: '#d32f2f' },
    { key: '--color-warning', label: '警告色', default: 'darkgoldenrod' },
    { key: '--border-gray', label: '边框颜色', default: '#d1d1d6' }
  ]
}

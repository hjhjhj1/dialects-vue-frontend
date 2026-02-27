import { reactive, computed } from 'vue'

const STORAGE_KEY = 'app-theme-preference'
const CUSTOM_THEME_KEY = 'app-custom-theme'

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  CUSTOM: 'custom'
}

export const defaultLightTheme = {
  name: '浅色主题',
  mode: THEME_MODES.LIGHT,
  isDark: false,
  colors: {
    primary: '#007aff',
    primaryHover: '#005ecb',
    background: '#e0e6f6',
    surface: '#ffffff',
    textPrimary: '#1d1d1f',
    textSecondary: '#86868b',
    border: 'rgba(0, 0, 0, 0.1)',
    cardBg: 'rgba(255, 255, 255, 0.5)',
    glassBg: 'rgba(255, 255, 255, 0.3)'
  }
}

export const defaultDarkTheme = {
  name: '深色主题',
  mode: THEME_MODES.DARK,
  isDark: true,
  colors: {
    primary: '#0a84ff',
    primaryHover: '#4090ff',
    background: '#1c1c1e',
    surface: '#2c2c2e',
    textPrimary: '#ffffff',
    textSecondary: '#8e8e93',
    border: 'rgba(255, 255, 255, 0.1)',
    cardBg: 'rgba(44, 44, 46, 0.8)',
    glassBg: 'rgba(44, 44, 46, 0.6)'
  }
}

const defaultCustomTheme = {
  name: '自定义主题',
  mode: THEME_MODES.CUSTOM,
  isDark: false,
  colors: {
    primary: '#007aff',
    primaryHover: '#005ecb',
    background: '#e0e6f6',
    surface: '#ffffff',
    textPrimary: '#1d1d1f',
    textSecondary: '#86868b',
    border: 'rgba(0, 0, 0, 0.1)',
    cardBg: 'rgba(255, 255, 255, 0.5)',
    glassBg: 'rgba(255, 255, 255, 0.3)'
  }
}

export const themeStore = reactive({
  currentMode: THEME_MODES.LIGHT,
  customTheme: JSON.parse(JSON.stringify(defaultCustomTheme)),
  isInitialized: false
})

export const currentTheme = computed(() => {
  switch (themeStore.currentMode) {
    case THEME_MODES.DARK:
      return defaultDarkTheme
    case THEME_MODES.CUSTOM:
      return themeStore.customTheme
    default:
      return defaultLightTheme
  }
})

export function initTheme() {
  if (themeStore.isInitialized) return
  
  try {
    const savedMode = localStorage.getItem(STORAGE_KEY)
    const savedCustomTheme = localStorage.getItem(CUSTOM_THEME_KEY)
    
    if (savedCustomTheme) {
      const parsed = JSON.parse(savedCustomTheme)
      if (parsed && parsed.colors) {
        themeStore.customTheme = parsed
      }
    }
    
    if (savedMode && Object.values(THEME_MODES).includes(savedMode)) {
      themeStore.currentMode = savedMode
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      themeStore.currentMode = prefersDark ? THEME_MODES.DARK : THEME_MODES.LIGHT
    }
    
    applyTheme(currentTheme.value)
  } catch (e) {
    console.warn('Theme initialization error:', e)
  }
  
  themeStore.isInitialized = true
}

export function setTheme(mode) {
  if (!Object.values(THEME_MODES).includes(mode)) {
    console.warn('Invalid theme mode:', mode)
    return
  }
  
  themeStore.currentMode = mode
  localStorage.setItem(STORAGE_KEY, mode)
  
  const theme = currentTheme.value
  applyTheme(theme)
  
  console.log('Theme switched to:', mode, theme.name)
}

export function updateCustomTheme(colors) {
  themeStore.customTheme.colors = { ...themeStore.customTheme.colors, ...colors }
  
  themeStore.customTheme.isDark = isColorDark(themeStore.customTheme.colors.background)
  
  localStorage.setItem(CUSTOM_THEME_KEY, JSON.stringify(themeStore.customTheme))
  
  if (themeStore.currentMode === THEME_MODES.CUSTOM) {
    applyTheme(currentTheme.value)
  }
}

function isColorDark(color) {
  const hex = color.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness < 128
}

export function resetCustomTheme() {
  themeStore.customTheme = JSON.parse(JSON.stringify(defaultCustomTheme))
  localStorage.setItem(CUSTOM_THEME_KEY, JSON.stringify(themeStore.customTheme))
  
  if (themeStore.currentMode === THEME_MODES.CUSTOM) {
    applyTheme(currentTheme.value)
  }
}

function applyTheme(theme) {
  const root = document.documentElement
  
  root.setAttribute('data-theme', theme.mode)
  
  const { colors, isDark } = theme
  
  root.style.setProperty('--color-primary', colors.primary)
  root.style.setProperty('--color-primary-hover', colors.primaryHover)
  root.style.setProperty('--bg-body', colors.background)
  root.style.setProperty('--bg-white', colors.surface)
  root.style.setProperty('--text-primary', colors.textPrimary)
  root.style.setProperty('--text-secondary', colors.textSecondary)
  root.style.setProperty('--color-text-primary', colors.textPrimary)
  root.style.setProperty('--color-text-secondary', colors.textSecondary)
  root.style.setProperty('--border-medium', colors.border)
  root.style.setProperty('--glass-light', colors.glassBg)
  root.style.setProperty('--glass-medium', colors.cardBg)
  
  if (isDark) {
    applyDarkThemeOverrides()
  } else {
    clearDarkThemeOverrides()
  }
}

function applyDarkThemeOverrides() {
  const root = document.documentElement
  
  root.style.setProperty('--text-tertiary', '#8e8e93')
  root.style.setProperty('--text-muted', '#636366')
  root.style.setProperty('--text-dark', '#ffffff')
  root.style.setProperty('--text-medium', '#aeaeb2')
  root.style.setProperty('--text-gray', '#aeaeb2')
  
  root.style.setProperty('--bg-light-gray', '#2c2c2e')
  root.style.setProperty('--bg-blue-hover', 'rgba(10, 132, 255, 0.2)')
  
  root.style.setProperty('--glass-lighter', 'rgba(44, 44, 46, 0.5)')
  root.style.setProperty('--glass-lighter2', 'rgba(44, 44, 46, 0.55)')
  root.style.setProperty('--glass-lighter3', 'rgba(44, 44, 46, 0.9)')
  root.style.setProperty('--glass-medium2', 'rgba(44, 44, 46, 0.7)')
  root.style.setProperty('--glass-medium-strong', 'rgba(44, 44, 46, 0.8)')
  root.style.setProperty('--glass-heavy', 'rgba(28, 28, 30, 0.95)')
  root.style.setProperty('--glass-border', 'rgba(255, 255, 255, 0.15)')
  root.style.setProperty('--glass-border-strong', 'rgba(255, 255, 255, 0.2)')
  
  root.style.setProperty('--border-light', 'rgba(255, 255, 255, 0.08)')
  root.style.setProperty('--border-gray', '#3a3a3c')
  root.style.setProperty('--border-gray-light', 'rgba(255, 255, 255, 0.1)')
  root.style.setProperty('--border-divider', '#3a3a3c')
  
  root.style.setProperty('--bg-hover-light', 'rgba(255, 255, 255, 0.05)')
  root.style.setProperty('--bg-hover', 'rgba(255, 255, 255, 0.08)')
  root.style.setProperty('--bg-hover-medium', 'rgba(255, 255, 255, 0.1)')
  root.style.setProperty('--bg-hover-strong', 'rgba(255, 255, 255, 0.15)')
  root.style.setProperty('--bg-overlay', 'rgba(0, 0, 0, 0.6)')
  root.style.setProperty('--bg-overlay-dark', 'rgba(0, 0, 0, 0.8)')
  
  root.style.setProperty('--color-primary-light', 'rgba(10, 132, 255, 0.15)')
  root.style.setProperty('--color-primary-light2', 'rgba(10, 132, 255, 0.2)')
  root.style.setProperty('--color-primary-medium', 'rgba(10, 132, 255, 0.25)')
  root.style.setProperty('--color-primary-border', 'rgba(10, 132, 255, 0.3)')
  root.style.setProperty('--color-primary-shadow', 'rgba(10, 132, 255, 0.3)')
  
  root.style.setProperty('--shadow-sm', '0 2px 8px rgba(0, 0, 0, 0.3)')
  root.style.setProperty('--shadow-md', '0 4px 16px rgba(0, 0, 0, 0.4)')
  root.style.setProperty('--shadow-lg', '0 8px 32px rgba(0, 0, 0, 0.5)')
  root.style.setProperty('--shadow-xl', '0 18px 60px rgba(0, 0, 0, 0.6)')
  
  root.style.setProperty('--color-blue-custom', '#0a84ff')
  root.style.setProperty('--color-blue-custom-light', 'rgba(10, 132, 255, 0.15)')
  root.style.setProperty('--color-blue-custom-bg', '#1c1c1e')
  root.style.setProperty('--color-blue-very-light', '#2c2c2e')
}

function clearDarkThemeOverrides() {
  const root = document.documentElement
  
  root.style.removeProperty('--text-tertiary')
  root.style.removeProperty('--text-muted')
  root.style.removeProperty('--text-dark')
  root.style.removeProperty('--text-medium')
  root.style.removeProperty('--text-gray')
  
  root.style.removeProperty('--bg-light-gray')
  root.style.removeProperty('--bg-blue-hover')
  
  root.style.removeProperty('--glass-lighter')
  root.style.removeProperty('--glass-lighter2')
  root.style.removeProperty('--glass-lighter3')
  root.style.removeProperty('--glass-medium2')
  root.style.removeProperty('--glass-medium-strong')
  root.style.removeProperty('--glass-heavy')
  root.style.removeProperty('--glass-border')
  root.style.removeProperty('--glass-border-strong')
  
  root.style.removeProperty('--border-light')
  root.style.removeProperty('--border-gray')
  root.style.removeProperty('--border-gray-light')
  root.style.removeProperty('--border-divider')
  
  root.style.removeProperty('--bg-hover-light')
  root.style.removeProperty('--bg-hover')
  root.style.removeProperty('--bg-hover-medium')
  root.style.removeProperty('--bg-hover-strong')
  root.style.removeProperty('--bg-overlay')
  root.style.removeProperty('--bg-overlay-dark')
  
  root.style.removeProperty('--color-primary-light')
  root.style.removeProperty('--color-primary-light2')
  root.style.removeProperty('--color-primary-medium')
  root.style.removeProperty('--color-primary-border')
  root.style.removeProperty('--color-primary-shadow')
  
  root.style.removeProperty('--shadow-sm')
  root.style.removeProperty('--shadow-md')
  root.style.removeProperty('--shadow-lg')
  root.style.removeProperty('--shadow-xl')
  
  root.style.removeProperty('--color-blue-custom')
  root.style.removeProperty('--color-blue-custom-light')
  root.style.removeProperty('--color-blue-custom-bg')
  root.style.removeProperty('--color-blue-very-light')
}

export function useTheme() {
  return {
    themeStore,
    currentTheme,
    setTheme,
    updateCustomTheme,
    resetCustomTheme,
    THEME_MODES
  }
}

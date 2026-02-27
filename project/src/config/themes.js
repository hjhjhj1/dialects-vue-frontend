export const THEME_KEY = 'dialects-theme-preference'
export const THEME_MODE_KEY = 'dialects-theme-mode'
export const CUSTOM_THEME_KEY = 'dialects-custom-theme'

export const defaultThemes = {
  light: {
    name: '浅色模式',
    colors: {
      primary: '#007aff',
      primaryHover: '#005ecb',
      primaryLight: 'rgba(0, 122, 255, 0.1)',

      background: '#e0e6f6',
      backgroundCard: '#ffffff',
      backgroundSecondary: '#f9f9fb',
      backgroundTertiary: '#f5f5f7',

      textPrimary: '#1d1d1f',
      textSecondary: '#86868b',
      textTertiary: '#666666',

      border: 'rgba(0, 0, 0, 0.1)',
      borderLight: 'rgba(0, 0, 0, 0.05)',

      glass: 'rgba(255, 255, 255, 0.5)',
      glassBorder: 'rgba(255, 255, 255, 0.5)',

      error: '#ff3b30',
      danger: '#ff3b30',
      errorBackground: 'rgba(255, 59, 48, 0.1)',
      success: '#28a745',
      warning: '#ffc107'
    }
  },
  dark: {
    name: '深色模式',
    colors: {
      primary: '#0a84ff',
      primaryHover: '#0066d6',
      primaryLight: 'rgba(10, 132, 255, 0.15)',

      background: '#1a1a2e',
      backgroundCard: '#25253d',
      backgroundSecondary: '#2d2d44',
      backgroundTertiary: '#3a3a5c',

      textPrimary: '#ffffff',
      textSecondary: '#9898a8',
      textTertiary: '#78788a',

      border: 'rgba(255, 255, 255, 0.1)',
      borderLight: 'rgba(255, 255, 255, 0.05)',

      glass: 'rgba(37, 37, 61, 0.7)',
      glassBorder: 'rgba(255, 255, 255, 0.1)',

      error: '#ff453a',
      danger: '#ff453a',
      errorBackground: 'rgba(255, 69, 58, 0.15)',
      success: '#30d158',
      warning: '#ffd60a'
    }
  }
}

export const presetThemes = {
  ocean: {
    name: '海洋蓝',
    mode: 'light',
    colors: {
      primary: '#0099cc',
      primaryHover: '#0077aa',
      primaryLight: 'rgba(0, 153, 204, 0.12)',

      background: '#e6f4f9',
      backgroundCard: '#ffffff',
      backgroundSecondary: '#f0f8fc',
      backgroundTertiary: '#e1f0f7',

      textPrimary: '#1a3a4a',
      textSecondary: '#5a7a8a',
      textTertiary: '#7a9aaa',

      border: 'rgba(0, 102, 136, 0.15)',
      borderLight: 'rgba(0, 102, 136, 0.08)',

      glass: 'rgba(255, 255, 255, 0.65)',
      glassBorder: 'rgba(0, 153, 204, 0.2)',

      error: '#e63946',
      danger: '#e63946',
      errorBackground: 'rgba(230, 57, 70, 0.1)',
      success: '#2a9d8f',
      warning: '#f4a261'
    }
  },
  forest: {
    name: '森林绿',
    mode: 'light',
    colors: {
      primary: '#2d6a4f',
      primaryHover: '#1b4332',
      primaryLight: 'rgba(45, 106, 79, 0.12)',

      background: '#e9f5ed',
      backgroundCard: '#ffffff',
      backgroundSecondary: '#f2f9f4',
      backgroundTertiary: '#d8ebe0',

      textPrimary: '#1a2f1f',
      textSecondary: '#5a7a6a',
      textTertiary: '#7a998a',

      border: 'rgba(45, 106, 79, 0.15)',
      borderLight: 'rgba(45, 106, 79, 0.08)',

      glass: 'rgba(255, 255, 255, 0.65)',
      glassBorder: 'rgba(45, 106, 79, 0.2)',

      error: '#dc2f02',
      danger: '#dc2f02',
      errorBackground: 'rgba(220, 47, 2, 0.1)',
      success: '#38b000',
      warning: '#ffb703'
    }
  },
  sunset: {
    name: '日落橙',
    mode: 'light',
    colors: {
      primary: '#e76f51',
      primaryHover: '#d55e3f',
      primaryLight: 'rgba(231, 111, 81, 0.12)',

      background: '#fdf2ed',
      backgroundCard: '#ffffff',
      backgroundSecondary: '#fef6f2',
      backgroundTertiary: '#fbe8df',

      textPrimary: '#3a2a25',
      textSecondary: '#7a6a65',
      textTertiary: '#9a8a85',

      border: 'rgba(231, 111, 81, 0.15)',
      borderLight: 'rgba(231, 111, 81, 0.08)',

      glass: 'rgba(255, 255, 255, 0.65)',
      glassBorder: 'rgba(231, 111, 81, 0.2)',

      error: '#d62828',
      danger: '#d62828',
      errorBackground: 'rgba(214, 40, 40, 0.1)',
      success: '#38b000',
      warning: '#fca311'
    }
  },
  midnight: {
    name: '午夜紫',
    mode: 'dark',
    colors: {
      primary: '#9d4edd',
      primaryHover: '#7b2cbf',
      primaryLight: 'rgba(157, 78, 221, 0.2)',

      background: '#10002b',
      backgroundCard: '#240046',
      backgroundSecondary: '#3c096c',
      backgroundTertiary: '#5a189a',

      textPrimary: '#e8e0f8',
      textSecondary: '#b8a8d8',
      textTertiary: '#9888b8',

      border: 'rgba(157, 78, 221, 0.2)',
      borderLight: 'rgba(157, 78, 221, 0.1)',

      glass: 'rgba(36, 0, 70, 0.8)',
      glassBorder: 'rgba(157, 78, 221, 0.25)',

      error: '#ff595e',
      danger: '#ff595e',
      errorBackground: 'rgba(255, 89, 94, 0.15)',
      success: '#4ade80',
      warning: '#fbbf24'
    }
  },
  royal: {
    name: '皇家蓝',
    mode: 'dark',
    colors: {
      primary: '#4361ee',
      primaryHover: '#3a56d4',
      primaryLight: 'rgba(67, 97, 238, 0.2)',

      background: '#0f172a',
      backgroundCard: '#1e293b',
      backgroundSecondary: '#334155',
      backgroundTertiary: '#475569',

      textPrimary: '#f8fafc',
      textSecondary: '#94a3b8',
      textTertiary: '#64748b',

      border: 'rgba(67, 97, 238, 0.2)',
      borderLight: 'rgba(67, 97, 238, 0.1)',

      glass: 'rgba(30, 41, 59, 0.85)',
      glassBorder: 'rgba(67, 97, 238, 0.25)',

      error: '#ef4444',
      danger: '#ef4444',
      errorBackground: 'rgba(239, 68, 68, 0.15)',
      success: '#22c55e',
      warning: '#eab308'
    }
  }
}

export function getAllThemes() {
  return {
    light: { ...defaultThemes.light, key: 'light', type: 'default', mode: 'light' },
    dark: { ...defaultThemes.dark, key: 'dark', type: 'default', mode: 'dark' },
    ...Object.entries(presetThemes).reduce((acc, [key, theme]) => {
      acc[key] = { ...theme, key, type: 'preset' }
      return acc
    }, {})
  }
}

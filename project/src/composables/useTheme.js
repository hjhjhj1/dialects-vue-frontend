import { ref, computed } from 'vue';
import { defaultThemes, presetThemes, THEME_KEY, CUSTOM_THEME_KEY } from '../config/themes.js';
const currentThemeKey = ref('light');
const customTheme = ref(null);
const isInitialized = ref(false);
function loadFromStorage() {
 try {
 const savedTheme = localStorage.getItem(THEME_KEY);
 const savedCustom = localStorage.getItem(CUSTOM_THEME_KEY);
 if (savedCustom) {
 try {
 customTheme.value = JSON.parse(savedCustom);
 }
 catch (e) {
 customTheme.value = null;
 }
 }
 if (savedTheme) {
 currentThemeKey.value = savedTheme;
 }
 else {
 const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
 currentThemeKey.value = prefersDark ? 'dark' : 'light';
 }
 }
 catch (e) {
 currentThemeKey.value = 'light';
 customTheme.value = null;
 }
}
function saveToStorage() {
 try {
 localStorage.setItem(THEME_KEY, currentThemeKey.value);
 if (customTheme.value) {
 localStorage.setItem(CUSTOM_THEME_KEY, JSON.stringify(customTheme.value));
 }
 }
 catch (e) {
 console.warn('Failed to save theme to localStorage:', e);
 }
}
function getThemeColors(themeKey) {
 if (themeKey === 'custom' && customTheme.value) {
 return customTheme.value.colors;
 }
 if (presetThemes[themeKey]) {
 return presetThemes[themeKey].colors;
 }
 return defaultThemes[themeKey]?.colors || defaultThemes.light.colors;
}
function applyTheme(colors) {
 const root = document.documentElement;
 root.style.setProperty('--color-primary', colors.primary);
 root.style.setProperty('--color-primary-hover', colors.primaryHover);
 root.style.setProperty('--color-primary-light', colors.primaryLight);
 root.style.setProperty('--color-primary-light2', adjustAlpha(colors.primary, 0.16));
 root.style.setProperty('--color-primary-light3', adjustAlpha(colors.primary, 0.12));
 root.style.setProperty('--color-primary-medium', adjustAlpha(colors.primary, 0.2));
 root.style.setProperty('--color-primary-medium2', adjustAlpha(colors.primary, 0.5));
 root.style.setProperty('--color-primary-border', adjustAlpha(colors.primary, 0.18));
 root.style.setProperty('--color-primary-border2', adjustAlpha(colors.primary, 0.22));
 root.style.setProperty('--color-primary-shadow', adjustAlpha(colors.primary, 0.2));
 root.style.setProperty('--color-primary-shadow-light', adjustAlpha(colors.primary, 0.3));
 root.style.setProperty('--bg-body', colors.background);
 root.style.setProperty('--bg-white', colors.backgroundCard);
 root.style.setProperty('--bg-light-gray', colors.backgroundSecondary);
 root.style.setProperty('--text-primary', colors.textPrimary);
 root.style.setProperty('--text-secondary', colors.textSecondary);
 root.style.setProperty('--text-tertiary', colors.textTertiary);
 root.style.setProperty('--color-text-primary', colors.textPrimary);
 root.style.setProperty('--color-text-secondary', colors.textSecondary);
 root.style.setProperty('--border-light', colors.borderLight);
 root.style.setProperty('--border-medium', colors.border);
 root.style.setProperty('--glass-light', adjustAlpha(colors.backgroundCard, 0.3));
 root.style.setProperty('--glass-lighter', adjustAlpha(colors.backgroundCard, 0.4));
 root.style.setProperty('--glass-lighter2', adjustAlpha(colors.backgroundCard, 0.42));
 root.style.setProperty('--glass-lighter3', adjustAlpha(colors.backgroundCard, 0.8));
 root.style.setProperty('--glass-medium', adjustAlpha(colors.backgroundCard, 0.5));
 root.style.setProperty('--glass-medium2', adjustAlpha(colors.backgroundCard, 0.6));
 root.style.setProperty('--glass-medium-strong', adjustAlpha(colors.backgroundCard, 0.7));
 root.style.setProperty('--glass-heavy', adjustAlpha(colors.backgroundCard, 0.85));
 root.style.setProperty('--glass-border', colors.glassBorder);
 root.style.setProperty('--glass-border-strong', colors.glassBorder);
 root.style.setProperty('--color-error', colors.error);
 root.style.setProperty('--color-error-light', colors.error);
 root.style.setProperty('--color-error-bg', colors.errorBackground);
 root.style.setProperty('--color-success', colors.success);
 root.style.setProperty('--color-warning', colors.warning);
 root.style.setProperty('--bg-hover', adjustAlpha(colors.textPrimary, 0.05));
 root.style.setProperty('--bg-hover-light', adjustAlpha(colors.textPrimary, 0.03));
 root.style.setProperty('--bg-hover-medium', adjustAlpha(colors.textPrimary, 0.06));
 root.style.setProperty('--bg-hover-strong', adjustAlpha(colors.textPrimary, 0.1));

 root.style.setProperty('--text-muted', colors.textSecondary);
 root.style.setProperty('--text-dark', adjustAlpha(colors.textPrimary, 0.9));
 root.style.setProperty('--text-dark-alpha', adjustAlpha(colors.textPrimary, 0.88));
 root.style.setProperty('--text-dark-medium', adjustAlpha(colors.textPrimary, 0.85));
 root.style.setProperty('--text-dark-light', adjustAlpha(colors.textPrimary, 0.88));
 root.style.setProperty('--text-dark-lighter', adjustAlpha(colors.textPrimary, 0.75));
 root.style.setProperty('--text-dark-lightest', adjustAlpha(colors.textPrimary, 0.85));
 root.style.setProperty('--text-medium', colors.textSecondary);
 root.style.setProperty('--text-gray', colors.textSecondary);
 root.style.setProperty('--text-white', colors.backgroundCard);

 root.style.setProperty('--glass-very-light', adjustAlpha(colors.backgroundCard, 0.05));
 root.style.setProperty('--glass-very-light2', adjustAlpha(colors.backgroundCard, 0.1));
 root.style.setProperty('--glass-very-light3', adjustAlpha(colors.backgroundCard, 0.15));
 root.style.setProperty('--glass-light2', adjustAlpha(colors.backgroundCard, 0.2));
 root.style.setProperty('--glass-border-weak', adjustAlpha(colors.backgroundCard, 0.35));

 root.style.setProperty('--border-gray', colors.borderLight);
 root.style.setProperty('--border-gray-light', colors.borderLight);
 root.style.setProperty('--border-gray-lighter', adjustAlpha(colors.border, 0.45));
 root.style.setProperty('--border-gray-lightest', adjustAlpha(colors.border, 0.25));
 root.style.setProperty('--border-gray-light2', adjustAlpha(colors.border, 0.25));
 root.style.setProperty('--border-gray-medium', adjustAlpha(colors.border, 0.3));
 root.style.setProperty('--border-divider', colors.borderLight);

 root.style.setProperty('--bg-blue-hover', adjustAlpha(colors.primary, 0.15));

 root.style.setProperty('--bg-card', colors.backgroundCard);
 root.style.setProperty('--color-danger', colors.danger || colors.error);
 root.style.setProperty('--color-danger-light', adjustAlpha(colors.danger || colors.error, 0.4));
 root.style.setProperty('--color-danger-light3', adjustAlpha(colors.danger || colors.error, 0.35));
 root.style.setProperty('--overlay-bg', adjustAlpha('#000000', 0.5));
}
function adjustAlpha(color, alpha) {
 if (color.startsWith('rgba')) {
 return color.replace(/rgba\(([^,]+),([^,]+),([^,]+),[^)]+\)/, `rgba($1,$2,$3,${alpha})`);
 }
 if (color.startsWith('#')) {
 const r = parseInt(color.slice(1, 3), 16);
 const g = parseInt(color.slice(3, 5), 16);
 const b = parseInt(color.slice(5, 7), 16);
 return `rgba(${r}, ${g}, ${b}, ${alpha})`;
 }
 return color;
}
let themeInstance = null;
export function useTheme() {
 if (themeInstance) {
 return themeInstance;
 }
 if (!isInitialized.value) {
 loadFromStorage();
 const colors = getThemeColors(currentThemeKey.value);
 applyTheme(colors);
 isInitialized.value = true;
 }
 const currentTheme = computed(() => {
 if (currentThemeKey.value === 'custom') {
 return customTheme.value;
 }
 return {
 ...(presetThemes[currentThemeKey.value] || defaultThemes[currentThemeKey.value]),
 key: currentThemeKey.value
 };
 });
 const availableThemes = computed(() => {
 const themes = [];
 themes.push({ key: 'light', ...defaultThemes.light, type: 'default' });
 themes.push({ key: 'dark', ...defaultThemes.dark, type: 'default' });
 Object.entries(presetThemes).forEach(([key, theme]) => {
 themes.push({ key, ...theme, type: 'preset' });
 });
 return themes;
 });
 function setTheme(themeKey) {
 currentThemeKey.value = themeKey;
 const colors = getThemeColors(themeKey);
 applyTheme(colors);
 saveToStorage();
 }
 function setCustomTheme(themeConfig) {
 customTheme.value = themeConfig;
 currentThemeKey.value = 'custom';
 applyTheme(themeConfig.colors);
 saveToStorage();
 }
 function resetCustomTheme() {
 customTheme.value = null;
 try {
 localStorage.removeItem(CUSTOM_THEME_KEY);
 }
 catch (e) { }
 const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
 setTheme(prefersDark ? 'dark' : 'light');
 }
 function resetToDefault() {
 customTheme.value = null;
 try {
 localStorage.removeItem(THEME_KEY);
 localStorage.removeItem(CUSTOM_THEME_KEY);
 }
 catch (e) { }
 const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
 setTheme(prefersDark ? 'dark' : 'light');
 }
 themeInstance = {
 currentThemeKey,
 currentTheme,
 customTheme,
 availableThemes,
 setTheme,
 setCustomTheme,
 resetCustomTheme,
 resetToDefault
 };
 return themeInstance;
}
export function initTheme() {
 useTheme();
}

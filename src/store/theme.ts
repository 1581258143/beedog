// src/store/theme.ts
import { defineStore } from 'pinia';

export type ThemeMode = string;

const STORAGE_KEY = 'beedog:theme';

export const useThemeStore = defineStore('theme', {
  state: () => ({
    mode: 'system' as ThemeMode,
    mql: null as MediaQueryList | null, // 用于监听系统主题
  }),
  actions: {
    init() {
      // 读取本地偏好
      const saved = (localStorage.getItem(STORAGE_KEY) as ThemeMode | null);
      this.mode = saved || 'system';
      // 初始化系统监听
      this.setupSystemWatcher();
      // 应用
      this.applyTheme();
    },
    setupSystemWatcher() {
      if (this.mql) {
        this.mql.removeEventListener?.('change', this.onSystemChange as any);
      }
      this.mql = window.matchMedia?.('(prefers-color-scheme: dark)') || null;
      this.mql?.addEventListener('change', this.onSystemChange as any);
    },
    onSystemChange() {
      if (this.mode === 'system') this.applyTheme();
    },
    setMode(mode: ThemeMode) {
      this.mode = mode;
      localStorage.setItem(STORAGE_KEY, mode);
      this.applyTheme();
    },
    toggleDark() {
      // 只在 light/dark 间切换；若当前是 system，则按系统当前值切到相反模式
      const isSystemDark = this.mql?.matches ?? false;
      const current = this.mode === 'system' ? (isSystemDark ? 'dark' : 'light') : this.mode;
      const next = current === 'dark' ? 'light' : 'dark';
      this.setMode(next);
    },
    applyTheme() {
      const root = document.documentElement;
      const isSystemDark = this.mql?.matches ?? false;
      const effective = this.mode === 'system' ? (isSystemDark ? 'dark' : 'light') : this.mode;

      if (effective === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme'); // 回到默认（亮色）:root
      }

      // 也可设置 <meta name="color-scheme"> 提示 UA
      let meta = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'color-scheme';
        document.head.appendChild(meta);
      }
      meta.content = effective === 'dark' ? 'dark light' : 'light dark';
    },
  },
});

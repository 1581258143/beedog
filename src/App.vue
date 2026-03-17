<template>
  <a-config-provider :theme="antdThemeConfig">
    <SiteLayout>
      <router-view />
    </SiteLayout>

    <ThemeToggle />
  </a-config-provider>
</template>

<script setup lang="ts">
import SiteLayout from './layouts/SiteLayout.vue';
import { computed, onMounted } from 'vue';
import { useAppStore } from '@/store/app';
import ThemeToggle from '@/components/ThemeToggle.vue';
import { useThemeStore } from '@/store/theme';
import { theme as antdTheme } from 'ant-design-vue';

const app = useAppStore();

onMounted(() => {
  app.loadMemesFromAssets();
});

const theme = useThemeStore();
const isDark = computed(() => {
  const systemDark = theme.mql?.matches ?? false;
  const mode = theme.mode;
  return mode === 'dark' || (mode === 'system' && systemDark);
});
console.log(isDark.value);
// 将你的 CSS 变量映射到 AntD token（重要）
const antdThemeConfig = computed(() => ({
  algorithm: isDark.value ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
  token: {
    // 主色和基础色（跟你的 tokens.css 保持一致）
    colorPrimary: '#ff5c01',
    borderRadius: 10,
  },
}));
</script>

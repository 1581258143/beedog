<template>
  <div class="social-buttons">
    <a-button :href="links.x" target="_blank" size="large">
      Follow X
    </a-button>
    <a-button :href="links.telegram" target="_blank" type="primary" size="large">
      Join Telegram
    </a-button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';

const app = useAppStore();
const { socialLinks: links } = storeToRefs(app);
</script>

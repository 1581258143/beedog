<template>
  <div class="meme-marquee" aria-live="polite">
    <div class="meme-marquee__track">
      <div v-for="m in memes" :key="m.id" class="meme-marquee__item card" :aria-label="m.title">
        <img :src="m.src" :alt="m.title" class="meme-marquee__img" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';

const { memes } = storeToRefs(useAppStore());
</script>

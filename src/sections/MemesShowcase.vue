<template>
  <section class="section memes" aria-label="memes showcase" style="margin-top: 30px; padding: 0">
    <div class="container">
      <a-list :grid="{ gutter: [6,6], xs: 2, sm: 4, md: 4, lg: 4, xl: 6, xxl: 6 }" :data-source="memes">
        <template #renderItem="{ item }">
          <a-list-item>
            <a-image :src="item.src" :alt="item.title" style="border-radius: var(--radius-md);width: 100%;aspect-ratio: 1 / 1;object-fit: cover;"/>
          </a-list-item>
        </template>
      </a-list>
    </div>
  </section>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';

const { memes } = storeToRefs(useAppStore());
</script>

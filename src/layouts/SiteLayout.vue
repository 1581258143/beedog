<template>
  <div class="site-layout">
    <AppHeader />
    <main id="main" class="site-layout__main" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
  
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
</script>



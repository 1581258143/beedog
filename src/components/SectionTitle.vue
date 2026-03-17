<template>
  <a-typography style="text-align: center">
    <a-typography-title :level="2">{{ title }}</a-typography-title>
    <a-typography-paragraph v-if="subtitle" type="secondary">
      {{ subtitle }}
    </a-typography-paragraph>
  </a-typography>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>();
</script>

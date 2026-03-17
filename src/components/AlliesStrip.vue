<template>
  <div class="allies-strip" aria-label="allies logos">
    <div class="allies-strip__track">
      <div v-for="ally in allies" :key="ally.name" class="allies-strip__item" :title="ally.name">
        <img class="allies-strip__logo" aria-hidden="true" :src="ally.image"/>
        <span class="allies-strip__name">{{ ally.name }}</span>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';
const { allies } = storeToRefs(useAppStore());
</script>



<template>
  <section class="section" aria-label="memes page">
    <div class="container">
      <SectionTitle title="More Memes" subtitle="More BeeDog memes,endless creations from the community." />
      <MemesShowcase />
    </div>
  </section>

</template>

<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue';
import MemesShowcase from '@/sections/MemesShowcase.vue';
</script>



<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="container header__inner">
      <router-link to="/" class="header__brand" aria-label="beedog home">
        <img :src="logoUrl" alt="beedog logo" class="header__logo" style="border-radius: 10px;" />
        <span>BEEDOG</span>
      </router-link>

      <nav class="header__nav" aria-label="primary" v-if="!isMobile">
        <router-link to="/" class="header__link">Home</router-link>
        <router-link to="/memes" class="header__link">Memes</router-link>
        <router-link to="/memeFactory" class="header__link">Meme Factory</router-link>
        <!-- <router-link to="/login" class="header__link">Honeycomb</router-link> -->
      </nav>

      <div class="header__actions" v-if="!isMobile">
        <SocialButtons />
      </div>

      <a-button v-if="isMobile" @click="drawerOpen = true">
        <HolderOutlined />
      </a-button>
    </div>

    <a-drawer
      placement="right"
      :open="drawerOpen"
      @close="drawerOpen = false"
      :width="280"
      :styles="{ body: { padding: '16px' } }"
      :title="'Menu'"
    >
      <nav class="header__drawer-nav" aria-label="mobile">
        <router-link to="/" class="header__drawer-link" @click.native="drawerOpen = false"
          >Home
        </router-link>
        <router-link to="/memes" class="header__drawer-link" @click.native="drawerOpen = false"
          >Memes
        </router-link>
        <router-link
          to="/memeFactory"
          class="header__drawer-link"
          @click.native="drawerOpen = false"
          >Meme Factory
        </router-link>
        <!-- <router-link to="/login" class="header__drawer-link" @click.native="drawerOpen = false"
          >Honeycomb
        </router-link> -->
      </nav>
      <div style="margin-top: 12px">
        <SocialButtons />
      </div>
    </a-drawer>
  </header>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue';
import { HolderOutlined } from '@ant-design/icons-vue';
import SocialButtons from './SocialButtons.vue';
import logoSvg from '@/assets/logo-icon.png';

const logoPng = import.meta.glob('@/assets/logo-mini.png', { as: 'url', eager: true }) as Record<
  string,
  string
>;
const logoUrl = Object.values(logoPng)[0] || logoSvg;

const drawerOpen = ref(false);
const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 8;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const isMobile = computed(() => window.matchMedia('(max-width: 991.98px)').matches);
</script>

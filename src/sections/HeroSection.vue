<template>
  <section class="section hero" aria-label="hero">
    <div class="container hero__inner">
      <div class="hero__left">
        <h1 class="hero__title">Beedog = <span>Meme First, Community Always</span></h1>
        <p class="hero__subtitle">A Chinese meme from Douyin — “the swollen-face puppy.”</p>
        <div class="hero__ctas">
          <!-- <a-button
            size="large"
            type="primary"
            href="https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=5wyk5pXfKYFCT7vJWcbwjZMyakfK5xs2kRSQb6Gobonk"
          >
            <DollarCircleOutlined />
            Buy BeeDog
          </a-button> -->
          <a-button size="large" :href="links.x">
            <TwitterOutlined />
            Follow X
          </a-button>
        </div>
      </div>
      <div class="hero__right">
        <div
          class="hero-card card card--floating"
          :class="{ 'is-playable': !!heroVideoUrl }"
          @click="handlePlay"
          role="button"
          :aria-label="heroVideoUrl ? 'Play hero video' : 'Hero card'"
        >
          <video
            v-if="heroVideoUrl && isPlaying"
            ref="videoEl"
            class="hero-card__video"
            :src="heroVideoUrl"
            :poster="heroImageUrl || undefined"
            playsinline
            controls
            autoplay
          ></video>
          <template v-else>
            <img v-if="heroImageUrl" class="hero-card__img" :src="heroImageUrl" alt="beedog hero" />
            <template v-else>
              <div class="hero-card__circle" aria-hidden="true"></div>
              <div class="hero-card__dots" aria-hidden="true"></div>
            </template>
            <button v-if="heroVideoUrl" class="hero-card__play" aria-label="Play video">
              <PlayCircleOutlined />
            </button>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';
import { DollarCircleOutlined, TwitterOutlined } from '@ant-design/icons-vue';
import { PlayCircleOutlined } from '@ant-design/icons-vue';

const { memes, socialLinks: links } = storeToRefs(useAppStore());

// Poster image: src/assets/main.(png|jpg|jpeg|webp|svg)
const heroImgModules = import.meta.glob('@/assets/main.{png,jpg,jpeg,webp,svg}', {
  as: 'url',
  eager: true,
}) as Record<string, string>;
const heroImageUrl = Object.values(heroImgModules)[0] || (memes.value[0]?.src ?? '');

// Video: prefer src/assets/main.(mp4|webm|ogg), fallback to main-video.*
const heroVideoMain = import.meta.glob('@/assets/main.{mp4,webm,ogg}', {
  as: 'url',
  eager: true,
}) as Record<string, string>;
const heroVideoAlt = import.meta.glob('@/assets/main-video.{mp4,webm,ogg}', {
  as: 'url',
  eager: true,
}) as Record<string, string>;
const heroVideoUrl = Object.values(heroVideoMain)[0] || Object.values(heroVideoAlt)[0] || '';

import { ref } from 'vue';

const isPlaying = ref(false);
const videoEl = ref<HTMLVideoElement | null>(null);

function handlePlay() {
  if (!heroVideoUrl) return;
  if (!isPlaying.value) {
    isPlaying.value = true;
  } else if (videoEl.value) {
    if (videoEl.value.paused) videoEl.value.play();
    else videoEl.value.pause();
  }
}
</script>

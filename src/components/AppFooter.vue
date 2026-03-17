<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__left">
        <p class="footer__copyright">
          © {{ new Date().getFullYear() }} BeeDog. All rights reserved.
        </p>
      </div>
      <div class="footer__right">
        <nav class="footer__nav" aria-label="footer">
          <a :href="links.telegram" target="_blank" class="footer__link">Join Telegram</a>
          <a :href="links.x" target="_blank" class="footer__link">Follow X</a>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useAppStore } from "@/store/app";

const app = useAppStore();
const { socialLinks: links } = storeToRefs(app);
</script>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAppStore } from '@/store/app';
import { Input, Tag, Empty } from 'ant-design-vue';

const app = useAppStore();
const q = ref('');
const tag = ref<string | null>(null);

const tags = computed(() => {
  const set = new Set<string>();
  app.stickers.forEach((s) => s.tags?.forEach((t) => set.add(t)));
  return Array.from(set.values());
});

const filtered = computed(() => {
  const kw = q.value.trim().toLowerCase();
  return app.stickers.filter((s) => {
    const byTag = tag.value ? s.tags?.includes(tag.value) : true;
    const byKw = !kw || s.name.toLowerCase().includes(kw);
    return byTag && byKw;
  });
});

const emit = defineEmits<{ (e: 'pick', url: string): void }>();

function pick(url: string) {
  emit('pick', url);
}
</script>

<template>
  <div class="palette">
    <div class="palette__filter">
      <Input v-model:value="q" placeholder="搜索贴纸…" allow-clear />
      <div class="palette__tags">
        <Tag :checked="!tag" checkable @click="tag = null">All</Tag>
        <Tag v-for="t in tags" :key="t" :checked="tag === t" checkable @click="tag = t">{{
          t
        }}</Tag>
      </div>
    </div>
    <div class="palette__grid">
      <button
        v-for="s in filtered"
        :key="s.id"
        class="palette__item"
        @click="pick(s.url)"
        :aria-label="'Add ' + s.name"
      >
        <img :src="s.thumb" :alt="s.name" />
        <span class="palette__name">{{ s.name }}</span>
      </button>
      <Empty v-if="!filtered.length" description="没有匹配的贴纸" />
    </div>
  </div>
</template>

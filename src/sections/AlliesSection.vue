<template>
  <section class="section allies" aria-label="allies">
    <div class="container">
      <SectionTitle title="Allies" subtitle="Win & Help Win" />
      <a-row :gutter="[24, 24]" style="margin-top: 30px">
        <a-col :span="24" :sm="6" v-for="a in allies" :key="a.name">
          <a-button style="height: 100%; width: 100%; padding: 20px 0">
            <a-flex gap="large" justify="center" align="center">
              <a-avatar :size="64" :src="a.image">
                <template #icon>
                  <UserOutlined />
                </template>
              </a-avatar>
              <a-typography style="text-align: left; width: calc(100% - 130px)">
                <a-typography-title :level="4">{{ a.name }}</a-typography-title>
                <a-typography-text type="secondary" :content="a.tagline" ellipsis />
              </a-typography>
            </a-flex>
          </a-button>
        </a-col>
      </a-row>
    </div>
  </section>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';
import SectionTitle from '@/components/SectionTitle.vue';
import { UserOutlined } from '@ant-design/icons-vue';

const { allies } = storeToRefs(useAppStore());
</script>

<template>
  <section class="section cores" aria-label="Core Contributors">
    <div class="container">
      <SectionTitle
        title="Core Contributors"
        subtitle="Salute to everyone who contributes to the community(排名不分先后)"
      />
      <a-row :gutter="[24, 24]" style="margin-top: 30px">
        <a-col :span="12" :sm="6" v-for="a in members">
          <a-button
            style="height: 100%; width: 100%; padding: 20px 0"
            type="dashed"
            :href="a.link"
            target="_blank"
          >
            <a-flex gap="small" justify="center" align="center" vertical>
              <a-avatar :size="64" :src="a.src">
                <template #icon>
                  <UserOutlined />
                </template>
              </a-avatar>
              <a-typography style="width: 90%">
                <a-typography-title :level="4">{{ a.name }}</a-typography-title>
                <!--                <a-typography-text type="secondary" :content="a.des" :ellipsis="{ rows: 2 }" />-->
              </a-typography>
            </a-flex>
          </a-button>
        </a-col>
      </a-row>
      <a-flex gap="small" justify="center" align="center" style="margin-top: 20px" vertical>
        <a-button href="https://x.com/i/communities/1943917664927109411/members">More</a-button>
      </a-flex>
    </div>
  </section>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/app';
import { UserOutlined } from '@ant-design/icons-vue';
import SectionTitle from '@/components/SectionTitle.vue';

const { members } = storeToRefs(useAppStore());
</script>

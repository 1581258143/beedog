<script setup lang="ts">
import { Button, Tooltip, Popconfirm } from 'ant-design-vue';

const emit = defineEmits<{
  (e: 'zoom', v: number): void;
  (e: 'flipX'): void;
  (e: 'flipY'): void;
  (e: 'lock'): void;
  (e: 'unlock'): void;
  (e: 'delete'): void;
  (e: 'clear'): void;
  (e: 'export'): void;
  (e:'toggleBgEdit'):void;  // ⭐ 新增
  (e:'bgContain'):void;     // ⭐ 新增
  (e:'bgCover'):void;       // ⭐ 新增
}>();
</script>

<template>
  <div class="factory-toolbar">
    <div class="factory-toolbar__group">
      <Tooltip title="放大画布">
        <Button @click="emit('zoom', +0.1)">＋</Button>
      </Tooltip>
      <Tooltip title="缩小画布">
        <Button @click="emit('zoom', -0.1)">－</Button>
      </Tooltip>
    </div>
    <div class="factory-toolbar__group">
      <Tooltip title="水平镜像选中">
        <Button @click="emit('flipX')">Flip X</Button>
      </Tooltip>
      <Tooltip title="垂直镜像选中">
        <Button @click="emit('flipY')">Flip Y</Button>
      </Tooltip>
      <Tooltip title="锁定">
        <Button @click="emit('lock')">Lock</Button>
      </Tooltip>
      <Tooltip title="解锁">
        <Button @click="emit('unlock')">Unlock</Button>
      </Tooltip>
    </div>
    <div class="factory-toolbar__group">
      <Tooltip title="编辑/锁定 背景图">
        <Button @click="emit('toggleBgEdit')">背景编辑</Button>
      </Tooltip>
      <Tooltip title="背景适配：完整显示（可能留白）">
        <Button @click="emit('bgContain')">Contain</Button>
      </Tooltip>
      <Tooltip title="背景适配：铺满（可能裁切）">
        <Button @click="emit('bgCover')">Cover</Button>
      </Tooltip>
    </div>
    <div class="factory-toolbar__group">
      <Popconfirm title="清空贴纸？" ok-text="清空" cancel-text="取消" @confirm="emit('clear')">
        <Button>清空</Button>
      </Popconfirm>

      <Tooltip title="删除选中">
        <Button danger @click="emit('delete')">Del</Button>
      </Tooltip>
      <Button type="primary" @click="emit('export')">导出 PNG</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { saveAs } from 'file-saver';
import StickerPalette from '@/components/StickerPalette.vue';
import FactoryToolbar from '@/components/FactoryToolbar.vue';

import { Image, Canvas } from 'fabric';
import { message } from 'ant-design-vue';
import SectionTitle from '@/components/SectionTitle.vue';

const canvasEl = ref<HTMLCanvasElement | null>(null);
let canvas: Canvas | null = null;
const zoom = ref(1);
const baseImage = ref<any>(null);

// 原生文件选择
const fileInput = ref<HTMLInputElement | null>(null);

function triggerChoose() {
  fileInput.value?.click();
}

function onFileChange(e: Event) {
  const files = (e.target as HTMLInputElement).files;
  if (!files || !files[0]) return;
  loadBaseFromFile(files[0]);
  // 清空 input，避免选同一文件不触发 change
  (e.target as HTMLInputElement).value = '';
}

// 拖拽上传（可选）
function onDrop(e: DragEvent) {
  e.preventDefault();
  const f = e.dataTransfer?.files?.[0];
  if (f) loadBaseFromFile(f);
}

function onDragOver(e: DragEvent) {
  e.preventDefault();
}

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  canvas?.dispose();
  canvas = null;
});

// —— 工具函数 —— //
function handleResize() {
  fitCanvasToSquare();
}

async function loadBaseFromFile(file: File) {
  if (!file) return;
  if (!/^image\//.test(file.type)) {
    message.error('只支持图片文件');
    return;
  }
  const maxMB = 15;
  if (file.size > maxMB * 1024 * 1024) {
    message.error(`图片过大（>${maxMB}MB）`);
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    const dataUrl = reader.result as string;
    try {
      // 先确保画布是最新的正方形
      fitCanvasToSquare();

      const img = await Image.fromURL(dataUrl, { crossOrigin: 'anonymous' });

      // 清理旧底图
      if (baseImage.value) {
        canvas?.remove(baseImage.value);
        baseImage.value = null;
      }

      const side = canvas!.getWidth() || 800;
      const scale = Math.min(side / (img.width || side), side / (img.height || side));

      img.scale(scale);
      img.set({
        selectable: !bgLocked.value,
        evented: !bgLocked.value,
        hasControls: !bgLocked.value,
        lockRotation: bgLocked.value ? true : false,
        left: side / 2,
        top: side / 2,
        originX: 'center',
        originY: 'center',
      });

      baseImage.value = img;
      canvas?.add(img);
      canvas?.renderAll();
      message.success('底图已载入');
    } catch (e) {
      console.error(e);
      message.error('加载图片失败');
    }
  };
  reader.onerror = () => message.error('读取文件失败');
  reader.readAsDataURL(file);
}

// 贴纸
async function addSticker(url: string) {
  if (!canvas) return;
  try {
    const img = await Image.fromURL(url, { crossOrigin: 'anonymous' });
    const cw = canvas.getWidth() || 800;
    const ch = canvas.getHeight() || 600;
    img.set({
      left: cw / 2,
      top: ch / 2,
      originX: 'center',
      originY: 'center',
      cornerStyle: 'circle',
      transparentCorners: false,
      borderColor: '#1890ff',
      cornerColor: '#1890ff',
      padding: 4,
    });
    img.scaleToWidth(Math.min(240, cw * 0.3));
    canvas.add(img);
    canvas.setActiveObject(img);
    canvas.renderAll();
  } catch (e) {
    console.error(e);
    message.error('贴纸加载失败');
  }
}

// 工具栏交互
function onZoom(delta: number) {
  if (!canvas) return;
  zoom.value = Math.max(0.2, Math.min(3, zoom.value + delta));
  canvas.setZoom(zoom.value);
  canvas.requestRenderAll();
}

function actObj(): any {
  return (canvas?.getActiveObject() as any) ?? null;
}

function flipX() {
  const o = actObj();
  if (o) {
    o.flipX = !o.flipX;
    canvas?.requestRenderAll();
  }
}

function flipY() {
  const o = actObj();
  if (o) {
    o.flipY = !o.flipY;
    canvas?.requestRenderAll();
  }
}

function lock() {
  const o = actObj();
  if (!o || !canvas) return;
  // 允许选择，但禁止一切变换
  o.selectable = true;
  o.evented = true;
  // Lock transforms
  // @ts-ignore
  o.lockMovementX = true;
  // @ts-ignore
  o.lockMovementY = true;
  // @ts-ignore
  o.lockScalingX = true;
  // @ts-ignore
  o.lockScalingY = true;
  // @ts-ignore
  o.lockRotation = true;
  // 控件隐藏 + 鼠标样式提示
  // @ts-ignore
  o.hasControls = false;
  // @ts-ignore
  o.hoverCursor = 'not-allowed';
  // 自定义标记（可选）
  // @ts-ignore
  o._beedogLocked = true;

  canvas.discardActiveObject();
  canvas.requestRenderAll();
}

function unlock() {
  const o = actObj();
  if (!o || !canvas) return;
  // 解除所有锁
  o.selectable = true;
  o.evented = true;
  // @ts-ignore
  o.lockMovementX = false;
  // @ts-ignore
  o.lockMovementY = false;
  // @ts-ignore
  o.lockScalingX = false;
  // @ts-ignore
  o.lockScalingY = false;
  // @ts-ignore
  o.lockRotation = false;
  // @ts-ignore
  o.hasControls = true;
  // @ts-ignore
  o.hoverCursor = 'move';
  // @ts-ignore
  o._beedogLocked = false;

  canvas.setActiveObject(o);
  canvas.requestRenderAll();
}

function delObj() {
  const o = actObj();
  if (o) {
    canvas?.remove(o);
    canvas?.requestRenderAll();
  }
}

function clearAll() {
  if (!canvas) return;
  const keep = baseImage.value;
  canvas.getObjects().forEach((o) => canvas!.remove(o));
  if (keep) {
    canvas.add(keep);
  }
  canvas.requestRenderAll();
}

// 导出
async function exportPNG() {
  if (!canvas) return;
  // 隐藏选框
  const act = canvas.getActiveObject();
  act && canvas.discardActiveObject();
  canvas.requestRenderAll();

  const dataURL = canvas.toDataURL({
    format: 'png',
    quality: 1,
    multiplier: 1,
    enableRetinaScaling: true,
  });

  // 转为 Blob 再保存，兼容性更好
  const blob = await (await fetch(dataURL)).blob();
  saveAs(blob, 'beedog-meme.png');
}

function fitCanvasToSquare() {
  if (!canvas) return;
  const wrap = document.querySelector('.factory__canvas-wrap') as HTMLElement;
  if (!wrap) return;
  // 取容器的内容宽度作为边长
  const side = Math.max(200, Math.floor(wrap.clientWidth));
  canvas.setWidth(side);
  canvas.setHeight(side);
  canvas.setViewportTransform([1, 0, 0, 1, 0, 0]); // 清视口缩放，保持真实像素
  canvas.requestRenderAll();

  // 如果已有底图，等比适配到正方形画布，并居中
  if (baseImage.value) {
    bgFitContain();
  }
}

function bgFitContain() {
  if (!canvas || !baseImage.value) return;
  const img = baseImage.value as any;
  const side = canvas.getWidth() || 800;
  const scale = Math.min(side / (img.width || side), side / (img.height || side));
  img.scale(scale);
  img.set({ left: side / 2, top: side / 2, originX: 'center', originY: 'center' });
  canvas.requestRenderAll();
}

function bgFitCover() {
  if (!canvas || !baseImage.value) return;
  const img = baseImage.value as any;
  const side = canvas.getWidth() || 800;
  const scale = Math.max(side / (img.width || side), side / (img.height || side));
  img.scale(scale);
  img.set({ left: side / 2, top: side / 2, originX: 'center', originY: 'center' });
  canvas.requestRenderAll();
}

// 是否锁定背景（默认锁定：不可选/不可拖）
const bgLocked = ref(true);

function applyBgLockState() {
  if (!canvas || !baseImage.value) return;
  const img = baseImage.value as any;
  img.selectable = !bgLocked.value;
  img.evented = !bgLocked.value;
  img.hasControls = !bgLocked.value;
  // 可自行决定是否允许旋转
  img.lockRotation = bgLocked.value ? true : false;
  img.hoverCursor = bgLocked.value ? 'default' : 'move';
  // 始终放到最底层显示
  canvas.requestRenderAll();
}

function toggleBgEdit() {
  bgLocked.value = !bgLocked.value;
  applyBgLockState();
}

onMounted(async () => {
  await nextTick();
  canvas = new Canvas(canvasEl.value!, {
    preserveObjectStacking: true,
    backgroundColor: '#fff',
    selection: true,
  });
  fitCanvasToSquare(); //
  window.addEventListener('resize', handleResize);
});
</script>

<template>
  <section class="section" aria-label="memes page">
    <div class="container">
      <SectionTitle title="Meme Factory" subtitle="BeeDog Meme Factory, quickly create your own custom meme." />
      <a-row :gutter="[16, 16]" style="margin-top: 30px">
        <a-col :span="24" :md="16">
          <a-card title="画布" :bordered="false">
            <div class="factory__uploader">
              <!-- 原生 input，100% 可靠 -->
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                @change="onFileChange"
                style="display: none"
              />
              <a-button @click="triggerChoose" type="primary">上传底图</a-button>
              <span class="factory__hint"
                >支持 jpg / png / webp（建议 ≤ 15MB），也可直接拖拽到画布区域</span
              >
            </div>
            <div
              class="factory__canvas-wrap"
              role="application"
              aria-label="Meme Editing Canvas"
              @drop="onDrop"
              @dragover="onDragOver"
            >
              <canvas ref="canvasEl" class="factory__canvas"></canvas>
            </div>

            <FactoryToolbar
              class="factory__toolbar"
              @zoom="onZoom"
              @flipX="flipX"
              @flipY="flipY"
              @lock="lock"
              @unlock="unlock"
              @delete="delObj"
              @clear="clearAll"
              @export="exportPNG"
              @toggleBgEdit="toggleBgEdit"
              @bgContain="bgFitContain"
              @bgCover="bgFitCover"
            />
          </a-card>
        </a-col>
        <a-col :span="24" :md="8">
          <a-card title="贴纸库" :bordered="false">
            <StickerPalette @pick="addSticker" />
          </a-card>
        </a-col>
      </a-row>
    </div>
  </section>
</template>

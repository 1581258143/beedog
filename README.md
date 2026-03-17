# beedog | 蜜蜂狗 — born from the “puffy‑cheek dog” meme

极简渐变风的官网脚手架，技术栈：Vite + Vue 3 + TypeScript + Ant Design Vue + Pinia + Vue Router + Axios + dayjs。CSS 全部集中到 `src/styles/`，采用 BEM + CSS 变量（design tokens）+ PostCSS Nesting。

## 技术栈

- Vite、Vue 3、TypeScript、Vue Router、Pinia
- Ant Design Vue（引入 `ant-design-vue/dist/reset.css`）
- Axios、dayjs
- ESLint + Prettier + Commitlint + Husky + lint-staged
- PostCSS nesting（原子化禁用，不使用 Tailwind）

## 运行

```bash
pnpm i
pnpm dev
```

等价命令：

```bash
npm i && npm run dev
# 或
yarn && yarn dev
```

## 构建与其他脚本

```bash
pnpm build     # 产物到 dist/
pnpm preview   # 本地预览构建产物
pnpm lint      # ESLint 检查
pnpm format    # Prettier 统一风格
pnpm typecheck # TS 类型检查
```

## 目录结构

```
beedog-site/
├─ index.html
├─ src/
│  ├─ main.ts
│  ├─ app.d.ts
│  ├─ App.vue
│  ├─ router/
│  ├─ store/
│  ├─ api/
│  ├─ assets/
│  ├─ styles/
│  ├─ layouts/
│  ├─ components/
│  ├─ sections/
│  └─ pages/
```

## 样式策略（BEM + Tokens）

- 全站样式集中在 `src/styles/*.css`；任何 `.vue` 禁止写 `<style>`。
- 变量集中在 `tokens.css`，示例：颜色（`--brand-yellow`、`--ink`）、排版（`--text-xl`）、间距（`--space-4`）、圆角与阴影。
- BEM：`block`、`block__element`、`block--modifier`。通用组件类如 `.btn`、`.card`、`.section`、`.grid`。
- 响应式断点：576/768/992/1200/1600，对齐 AntD。

## 提交流程与规范

- 提交信息遵循 Conventional Commits：`feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert`。
- Husky Hooks：
  - `pre-commit`: 运行 lint-staged（ESLint + Prettier）
  - `commit-msg`: 运行 commitlint 校验提交信息

## 可替换占位项

- 社媒链接：在 `src/store/app.ts` 的 `socialLinks` 中替换 X/TG URL。
- Allies 列表：`src/store/app.ts` 的 `allies`。
- Meme 图片：`src/store/app.ts` 的 `memes`，文件路径放入 `src/assets/meme-samples/`。
- 站点文案：`src/store/app.ts` 的 `siteName`、`slogan` 等。

## X 登录接入（TODO）

- `/login` 页面已留壳，后续接入 X OAuth：
  - 后端生成 request token，前端跳转到授权页
  - 回调后在前端用 `axios` 交换 access token，并在 `Pinia` 中存储用户态
  - 统一在 `api/http.ts` 拦截器里加 `Authorization` 头

## 许可证

MIT



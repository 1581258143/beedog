import { createApp} from 'vue';
import { createPinia } from 'pinia';
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';

import './styles/reset.css';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/utilities.css';

import App from './App.vue';
import router from './router';

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(Antd);
(() => {
  const saved = localStorage.getItem('beedog:theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();
import { useThemeStore } from '@/store/theme';
const theme = useThemeStore();
theme.init();
app.mount('#app');

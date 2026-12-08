// 应用入口：Pinia 提供语言状态（stores/i18n），路由见 router/index.js
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/space-button.css';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');

import { createRouter, createWebHistory } from 'vue-router';

const Home = () => import('@/pages/Home.vue');
const Memes = () => import('@/pages/Memes.vue');
const Community = () => import('@/pages/Community.vue');
const Login = () => import('@/pages/Login.vue');
const NotFound = () => import('@/pages/NotFound.vue');
const MemeFactory = () => import('@/pages/MemeFactory.vue');

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: Home },
    { path: '/memes', name: 'Memes', component: Memes },
    { path: '/community', name: 'Community', component: Community },
    { path: '/memeFactory', name: 'MemeFactory', component: MemeFactory },
    { path: '/login', name: 'Login', component: Login },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
  ],
  scrollBehavior() {
    return { top: 0, left: 0, behavior: 'smooth' };
  },
});

export default router;

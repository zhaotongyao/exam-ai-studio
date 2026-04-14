import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Dashboard from '../views/Dashboard.vue';
import ExamDetail from '../views/ExamDetail.vue';
import ExamInterface from '../views/ExamInterface.vue';
import Result from '../views/Result.vue';
import Profile from '../views/Profile.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
    { path: '/exam/:id', component: ExamDetail },
    { path: '/exam/:id/start', component: ExamInterface },
    { path: '/exam/:id/result', component: Result },
    { path: '/profile', component: Profile },
  ],
});

export default router;

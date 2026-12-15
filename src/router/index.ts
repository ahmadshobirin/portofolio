import { createRouter, createWebHashHistory } from 'vue-router';
import { routes } from './routes';

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return { ...savedPosition, behavior: 'instant' };
    }
    if (to.hash) {
      const navHeight = 64;
      return {
        el: to.hash,
        behavior: 'auto',
        top: navHeight,
      };
    }
    return { top: 0, behavior: 'instant' };
  },
});

export default router;
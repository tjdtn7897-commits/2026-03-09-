import { createRouter, createWebHistory } from "vue-router";
import MainComponent from "@/views/MainComponent.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: MainComponent,
    },
    {
      path: "/board/list",
      name: "boardList",
      component: () => import("../views/boardList.vue"),
    },
    {
      path: "/board/info/:no",
      name: "boardInfo",
      component: () => import("../views/boardInfo.vue"),
    },
    {
      path: "/board/add",
      name: "boardAdd",
      component: () => import("../views/boardAdd.vue"),
    },
    {
      path: "/board/update/:no",
      name: "boardUpdate",
      component: () => import("../views/boardUpdate.vue"),
    },
  ],
});

export default router;

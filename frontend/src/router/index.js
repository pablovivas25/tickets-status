import { createRouter, createWebHistory } from "vue-router";
import DashboardCompare from "../views/DashboardCompare.vue";

const routes = [
  {
    path: "/", // URL
    name: "dashboard",
    component: DashboardCompare,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

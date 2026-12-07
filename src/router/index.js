import { createRouter, createWebHistory } from "vue-router";
import ProductDetails from "../views/ProductDetails.vue";
import Home from "../views/Home.vue";
import Products from "../views/Products.vue";
import Cart from "../views/Cart.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/products", component: Products },
  { path: "/cart", component: Cart },
  {
    path: "/products/:id",
    component: ProductDetails,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

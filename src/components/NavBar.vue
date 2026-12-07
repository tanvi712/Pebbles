<script setup>
import { useCartStore } from "../stores/cart";

const cartStore = useCartStore();
</script>

<template>
  <nav class="navbar">
    <h2 class="logo">PEBBLES</h2>

    <div class="nav-links">
      <router-link to="/">Home</router-link>
      <router-link to="/products">Shop</router-link>
      <router-link to="/cart">
        Cart ({{
          cartStore.items.reduce((total, item) => total + item.quantity, 0)
        }})
      </router-link>
    </div>
  </nav>
</template>

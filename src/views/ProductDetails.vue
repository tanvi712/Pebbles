
<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCartStore } from "../stores/cart";
import { products } from "../data/products";

const router = useRouter();
const route = useRoute();
const cartStore = useCartStore();

const product = computed(() =>
  products.find((item) => item.id === Number(route.params.id))
);
</script>

<template>
  <div v-if="product" class="product-details">
    <button
      class="close-btn"
      aria-label="Back to products"
      @click="router.push('/products')"
    >
      &times;
    </button>

    <img
      :src="product.image"
      :alt="product.name"
    />

    <div>
      <h1>{{ product.name }}</h1>

      <span class="product-category">
        {{ product.category }}
      </span>

      <h2>&#8377;{{ product.price }}</h2>

      <p>{{ product.description }}</p>

      <button @click="cartStore.addToCart(product)">
        Add to Cart
      </button>
    </div>
  </div>

  <div v-else class="no-products">
    <h2>Product not found</h2>

    <button @click="router.push('/products')">
      Back to Products
    </button>
  </div>
</template>

<script setup>
import ProductDetails from "../views/ProductDetails.vue";
import { useCartStore } from "../stores/cart";
import { useRouter } from "vue-router";
const router = useRouter();
const cartStore = useCartStore();
const products = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
  },
  {
    id: 2,
    name: "Casual Denim Jeans",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
  },
  {
    id: 3,
    name: "Summer Dress",
    price: 999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
  },
  {
    id: 4,
    name: "Cotton T-Shirt",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
];
</script>

<template>
  <div class="products-page">
    <h1>Our Collection</h1>

    <div class="product-list">
      <div v-for="product in products" :key="product.id" class="product-card">
        <img :src="product.image" :alt="product.name" />
        <h3>{{ product.name }}</h3>
        <p>₹{{ product.price }}</p>
        <button @click="cartStore.addToCart(product)">Add to Cart</button>
        <p>
          <button @click="router.push(`/products/${product.id}`)">
            View Details
          </button>
        </p>
      </div>
    </div>
  </div>
</template>

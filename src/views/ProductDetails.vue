<script setup>
import { useRoute } from "vue-router";
import { useCartStore } from "../stores/cart";
import { useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();
const cartStore = useCartStore();

const products = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
    description: "A timeless white shirt for everyday style.",
  },
  {
    id: 2,
    name: "Casual Denim Jeans",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
    description: "Comfortable denim jeans for casual outings.",
  },
  {
    id: 3,
    name: "Summer Dress",
    price: 999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
    description: "A lightweight dress for your summer wardrobe.",
  },
  {
    id: 4,
    name: "Cotton T-Shirt",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description: "A soft cotton T-shirt for everyday comfort.",
  },
];

const product = products.find((item) => item.id === Number(route.params.id));
</script>

<template>
  <div v-if="product" class="product-details">
    <button class="close-btn" @click="router.push('/products')">×</button>
    <img :src="product.image" :alt="product.name" />

    <div>
      <h1>{{ product.name }}</h1>
      <h2>₹{{ product.price }}</h2>
      <p>{{ product.description }}</p>

      <button @click="cartStore.addToCart(product)">Add to Cart</button>
    </div>
  </div>

  <h2 v-else>Product not found</h2>
</template>

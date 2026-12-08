
<script setup>
import WhyChoosePebbles from "../components/WhyChoosePebbles.vue";
</script>

<template>
  <div class="home">
    <h1>Welcome to Pebbles</h1>

    <p>Your style, your story. Discover fashion!</p>

    <router-link to="/products" class="shop-now">
      Shop Now
    </router-link>
  </div>

  <WhyChoosePebbles />
</template>

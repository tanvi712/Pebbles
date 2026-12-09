
<script setup>
import WhyChoosePebbles from "../components/WhyChoosePebbles.vue";
</script>

<template>
  <div class="home">
    <h1>Welcome to Pebbles</h1>

    <p>Discover styles that match your everyday look.</p>

    <router-link to="/products" class="shop-now">
      Shop Now
    </router-link>

    <section class="category-section">
      <h2>Shop by Category</h2>
      <p>Find your style, your way.</p>

      <div class="category-grid">
        <router-link to="/products" class="category-card">
          <h3>Women's Wear</h3>
          <p>Explore everyday fashion</p>
        </router-link>

        <router-link to="/products" class="category-card">
          <h3>Men's Wear</h3>
          <p>Discover your style</p>
        </router-link>

        <router-link to="/products" class="category-card">
          <h3>Accessories</h3>
          <p>Complete your look</p>
        </router-link>
      </div>
    </section>
  </div>

  <WhyChoosePebbles />
</template>

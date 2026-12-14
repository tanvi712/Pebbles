
<script setup>
import { ref, computed } from "vue";
import { useCartStore } from "../stores/cart";
import { useRouter } from "vue-router";
import { products } from "../data/products";

const router = useRouter();
const cartStore = useCartStore();

// Search and filter state
const searchQuery = ref("");
const selectedCategory = ref("All");
const selectedPrice = ref("All");
const sortBy = ref("default");

// Generate categories from product data
const categories = computed(() => {
  return ["All", ...new Set(products.map((product) => product.category))];
});

// Search, filter and sort products
const filteredProducts = computed(() => {
  let result = [...products];

  // Search by product name
  const query = searchQuery.value.trim().toLowerCase();

  if (query) {
    result = result.filter((product) =>
      product.name.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (selectedCategory.value !== "All") {
    result = result.filter(
      (product) => product.category === selectedCategory.value
    );
  }

  // Filter by price range
  if (selectedPrice.value === "under500") {
    result = result.filter((product) => product.price < 500);
  } else if (selectedPrice.value === "500to1000") {
    result = result.filter(
      (product) => product.price >= 500 && product.price <= 1000
    );
  } else if (selectedPrice.value === "above1000") {
    result = result.filter((product) => product.price > 1000);
  }

  // Sort products
  if (sortBy.value === "price-low") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy.value === "price-high") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy.value === "name-az") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy.value === "name-za") {
    result.sort((a, b) => b.name.localeCompare(a.name));
  }

  return result;
});

// Reset all search and filter values
function resetFilters() {
  searchQuery.value = "";
  selectedCategory.value = "All";
  selectedPrice.value = "All";
  sortBy.value = "default";
}
</script>

<template>
  <div class="products-page">
    <h1>Our Collection</h1>

    <p class="collection-subtitle">
      Discover your next favourite style
    </p>

    <!-- Search and filter controls -->
    <div class="product-filters">
      <div class="filter-group search-group">
        <label for="product-search">Search Products</label>

        <input
          id="product-search"
          v-model="searchQuery"
          type="search"
          placeholder="Search products..."
        />
      </div>

      <div class="filter-group">
        <label for="category-filter">Category</label>

        <select
          id="category-filter"
          v-model="selectedCategory"
        >
          <option
            v-for="category in categories"
            :key="category"
            :value="category"
          >
            {{ category === "All" ? "All Categories" : category }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label for="price-filter">Price Range</label>

        <select
          id="price-filter"
          v-model="selectedPrice"
        >
          <option value="All">All Prices</option>
          <option value="under500">Below &#8377;500</option>
          <option value="500to1000">&#8377;500 - &#8377;1000</option>
          <option value="above1000">Above &#8377;1000</option>
        </select>
      </div>

      <div class="filter-group">
        <label for="sort-filter">Sort By</label>

        <select
          id="sort-filter"
          v-model="sortBy"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name-az">Name: A to Z</option>
          <option value="name-za">Name: Z to A</option>
        </select>
      </div>
    </div>

    <!-- Product count and reset button -->
    <div class="filter-results">
      <p aria-live="polite">
        Showing {{ filteredProducts.length }} of
        {{ products.length }} products
      </p>

      <button
        class="reset-filter-btn"
        @click="resetFilters"
      >
        Reset Filters
      </button>
    </div>

    <!-- Product listing -->
    <div
      v-if="filteredProducts.length > 0"
      class="product-list"
    >
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="product-card"
      >
        <img
          :src="product.image"
          :alt="product.name"
        />

        <h3>{{ product.name }}</h3>

        <span class="product-category">
          {{ product.category }}
        </span>

        <p>&#8377;{{ product.price }}</p>

        <button @click="cartStore.addToCart(product)">
          Add to Cart
        </button>

        <p>
          <button @click="router.push(`/products/${product.id}`)">
            View Details
          </button>
        </p>
      </div>
    </div>

    <!-- No results message -->
    <div v-else class="no-products">
      <h2>No products found</h2>

      <p>Try changing your search or filters.</p>

      <button @click="resetFilters">
        Clear All Filters
      </button>
    </div>
  </div>
</template>

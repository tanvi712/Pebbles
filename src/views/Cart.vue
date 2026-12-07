<script setup>
import { useCartStore } from "../stores/cart";
import { computed } from "vue";

const cartStore = useCartStore();

const totalPrice = computed(() => {
  return cartStore.items.reduce((total, product) => {
    return total + product.price * product.quantity;
  }, 0);
});

function removeFromCart(id) {
  const index = cartStore.items.findIndex((item) => item.id === id);

  if (index !== -1) {
    cartStore.items.splice(index, 1);
  }
}
</script>

<template>
  <div class="cart-page">
    <h1>Shopping Bag</h1>
    <p class="cart-subtitle">Your selected styles, ready to go.</p>

    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <h2>Your bag is empty</h2>
      <p>Looks like you haven't added anything yet.</p>
      <router-link to="/products">Continue Shopping</router-link>
    </div>

    <div v-else class="cart-layout">
      <div class="cart-items">
        <div
          v-for="(product, index) in cartStore.items"
          :key="index"
          class="cart-item"
        >
          <img :src="product.image" :alt="product.name" />

          <div class="item-details">
            <h3>{{ product.name }}</h3>
            <p>Fashion Collection</p>
            <strong>₹{{ product.price }}</strong>
            <div class="quantity-controls">
              <button
                @click="product.quantity--"
                :disabled="product.quantity <= 1"
              >
                −
              </button>

              <span>{{ product.quantity }}</span>

              <button @click="product.quantity++">+</button>
            </div>

            <button class="remove-btn" @click="removeFromCart(product.id)">
              Remove
            </button>
          </div>
        </div>
      </div>

      <div class="order-summary">
        <h2>Order Summary</h2>

        <div class="summary-row">
          <span>Items ({{ cartStore.items.length }})</span>
          <span>₹{{ totalPrice }}</span>
        </div>

        <div class="summary-row">
          <span>Delivery</span>
          <span>Free</span>
        </div>

        <hr />

        <div class="summary-row total-row">
          <strong>Total</strong>
          <strong>₹{{ totalPrice }}</strong>
        </div>

        <button class="checkout-btn">Proceed to Checkout</button>
        <router-link class="continue-link" to="/products">
          Continue Shopping
        </router-link>
      </div>
    </div>
  </div>
</template>

import { defineStore } from "pinia";
import { ref } from "vue";

export const useCartStore = defineStore("cart", () => {
  const items = ref([]);

  function addToCart(product) {
    console.log("Adding product:", product);

    const existingProduct = items.value.find((item) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      items.value.push({
        ...product,
        quantity: 1,
      });
    }

    console.log("Cart items:", items.value);
  }

  return {
    items,
    addToCart,
  };
});

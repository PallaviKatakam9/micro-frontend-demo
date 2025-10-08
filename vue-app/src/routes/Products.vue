<template>
  <div>
    <h1>Cart Items: {{ hostState.cart?.items?.length || 0 }}</h1>
    <button @click="addItem">Add Item</button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { hostState, initHostStore, dispatchToHost } from '../store/hostStore.js';

onMounted(async () => {
    await initHostStore();
});

function addItem() {
  dispatchToHost('addToCart',{ id: Date.now(), name: 'New Product' });
}

</script>


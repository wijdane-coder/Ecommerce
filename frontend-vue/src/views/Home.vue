<template>
  <div>
    <h2>Produits</h2>

    <div v-for="p in products" :key="p._id">
      <p>{{ p.name }} - {{ p.price }} MAD</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../api/axios";

const products = ref([]);

onMounted(async () => {
  const res = await api.get("/products");
  products.value = res.data;
});
</script>

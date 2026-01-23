<template>
  <div class="product-card">
    <img v-if="product.image" :src="product.image" alt="Image produit" />
    <h3>{{ product.name }}</h3>
    <p>{{ product.description }}</p>
    <p class="price">Prix: {{ product.price }} DH</p>
    <div class="actions">
      <button @click="$emit('edit', product)">Modifier</button>
      <button @click="$emit('delete', product._id)">Supprimer</button>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: { type: Object, required: true }
  }
};
</script>

<style scoped>
.product-card {
  border: 1px solid #ccc;
  padding: 15px;
  width: 220px;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  text-align: center;
  background-color: #fff;
}
.product-card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 5px;
  margin-bottom: 10px;
}
.product-card h3 {
  margin: 5px 0;
}
.product-card p {
  margin: 3px 0;
  font-size: 14px;
}
.product-card .price {
  font-weight: bold;
  color: #2a9d8f;
}
.product-card .actions {
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
}
.product-card button {
  padding: 5px 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  color: #fff;
}
.product-card button:first-child {
  background-color: #f4a261;
}
.product-card button:last-child {
  background-color: #e76f51;
}
.product-card button:hover {
  opacity: 0.8;
}
</style>

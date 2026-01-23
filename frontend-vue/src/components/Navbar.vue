<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/products">Produits</router-link> |
    <router-link to="/categories">Catégories</router-link>
  </nav>
</template>

<script>
export default {};
</script>

<style>
nav {
  padding: 10px;
  background: #f4f4f4;
}
nav a {
  margin-right: 10px;
  text-decoration: none;
  color: #333;
}
</style>

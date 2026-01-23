<template>
  <div class="card">
    <h3>{{ category.name }}</h3>
    <button @click="$emit('edit', category)">Modifier</button>
    <button @click="$emit('delete', category._id)">Supprimer</button>
  </div>
</template>

<script>
export default { props: { category: Object } };
</script>

<style>
.card { border: 1px solid #ddd; padding: 10px; width: 150px; margin-bottom: 10px; }
button { margin-top: 5px; margin-right: 5px; }
</style>

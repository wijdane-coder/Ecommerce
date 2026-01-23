<template>
  <div>
    <h1>Catégories</h1>

    <!-- Formulaire Ajouter / Modifier -->
    <form @submit.prevent="editing ? updateCategory() : addCategory()" class="add-form">
      <input v-model="newCategory.name" placeholder="Nom catégorie" required />
      <button type="submit">{{ editing ? "Modifier" : "Ajouter" }}</button>
      <button v-if="editing" type="button" @click="cancelEdit">Annuler</button>
    </form>

    <!-- Liste des catégories -->
    <div class="categories">
      <CategoryCard
        v-for="category in categories"
        :key="category._id"
        :category="category"
        @edit="startEdit"
        @delete="deleteCategory"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import CategoryCard from "../components/CategoryCard.vue";
import API from "../services/api.js";

export default {
  components: { CategoryCard },
  setup() {
    const categories = ref([]);
    const newCategory = ref({ name: "" });
    const editing = ref(false);
    const editingId = ref(null);

    const fetchCategories = async () => {
      try {
        const res = await API.get("/categories");
        categories.value = res.data;
      } catch (err) { console.error(err); }
    };

    const addCategory = async () => {
      try {
        const res = await API.post("/categories", newCategory.value);
        categories.value.push(res.data);
        newCategory.value = { name: "" };
      } catch (err) { console.error(err); }
    };

    const startEdit = (category) => {
      editing.value = true;
      editingId.value = category._id;
      newCategory.value = { ...category };
    };

    const cancelEdit = () => {
      editing.value = false;
      editingId.value = null;
      newCategory.value = { name: "" };
    };

    const updateCategory = async () => {
      try {
        const res = await API.put(`/categories/${editingId.value}`, newCategory.value);
        const index = categories.value.findIndex(c => c._id === editingId.value);
        categories.value[index] = res.data;
        cancelEdit();
      } catch (err) { console.error(err); }
    };

    const deleteCategory = async (id) => {
      try {
        await API.delete(`/categories/${id}`);
        categories.value = categories.value.filter(c => c._id !== id);
      } catch (err) { console.error(err); }
    };

    onMounted(fetchCategories);

    return { categories, newCategory, addCategory, startEdit, cancelEdit, updateCategory, deleteCategory, editing };
  },
};
</script>

<style>
.categories { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 20px; }
.add-form { margin-bottom: 20px; }
.add-form input { margin-right: 5px; }
</style>

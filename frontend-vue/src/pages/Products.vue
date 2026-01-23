<template>
  <div>
    <h1>Produits</h1>

    <!-- Formulaire Ajouter / Modifier -->
    <form @submit.prevent="editing ? updateProduct() : addProduct()" class="add-form">
      <input v-model="newProduct.name" placeholder="Nom" required />
      <input v-model.number="newProduct.price" placeholder="Prix" type="number" required />
      <input v-model="newProduct.description" placeholder="Description" />
      <input v-model="newProduct.image" placeholder="Image URL" />
      <button type="submit">{{ editing ? "Modifier" : "Ajouter" }}</button>
      <button v-if="editing" type="button" @click="cancelEdit">Annuler</button>
    </form>

    <!-- Liste des produits -->
    <div class="products">
      <ProductCard
        v-for="product in products"
        :key="product._id"
        :product="product"
        @delete="deleteProduct"
        @edit="startEdit"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import axios from "axios";
import ProductCard from "../components/ProductCard.vue";

export default {
  components: { ProductCard },
  setup() {
    const products = ref([]);
    const newProduct = ref({ name: "", price: 0, description: "", image: "" });
    const editing = ref(false);
    const editingId = ref(null);

    const API_URL = "http://localhost:3000/products";

    // Récupérer les produits
    const fetchProducts = async () => {
      try {
        const res = await axios.get(API_URL);
        products.value = res.data;
      } catch (err) {
        console.error(err);
      }
    };

    // Ajouter produit
    const addProduct = async () => {
      try {
        const res = await axios.post(API_URL, newProduct.value);
        products.value.push(res.data); // affichage immédiat
        newProduct.value = { name: "", price: 0, description: "", image: "" };
      } catch (err) {
        console.error(err);
      }
    };

    // Modifier produit
    const startEdit = (product) => {
      editing.value = true;
      editingId.value = product._id;
      newProduct.value = { ...product };
    };

    const updateProduct = async () => {
      try {
        const res = await axios.put(`${API_URL}/${editingId.value}`, newProduct.value);
        const index = products.value.findIndex(p => p._id === editingId.value);
        products.value[index] = res.data;
        cancelEdit();
      } catch (err) {
        console.error(err);
      }
    };

    const cancelEdit = () => {
      editing.value = false;
      editingId.value = null;
      newProduct.value = { name: "", price: 0, description: "", image: "" };
    };

    // Supprimer produit
    const deleteProduct = async (id) => {
      try {
        await axios.delete(`${API_URL}/${id}`);
        products.value = products.value.filter(p => p._id !== id);
      } catch (err) {
        console.error(err);
      }
    };

    onMounted(fetchProducts);

    return {
      products,
      newProduct,
      editing,
      addProduct,
      startEdit,
      updateProduct,
      cancelEdit,
      deleteProduct
    };
  }
};
</script>

<style>
.products {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}
.add-form {
  margin-bottom: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.add-form input {
  padding: 5px;
  border-radius: 5px;
  border: 1px solid #ccc;
}
.add-form button {
  padding: 5px 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  color: #fff;
  background-color: #2a9d8f;
}
.add-form button:hover {
  opacity: 0.8;
}
</style>

<template>
  <form @submit.prevent="login">
    <input v-model="email" placeholder="Email" />
    <input type="password" v-model="password" placeholder="Password" />
    <button>Login</button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import api from "../api/axios";


const email = ref("");
const password = ref("");

const login = async () => {
  const res = await api.post("/auth/login", {
    email: email.value,
    password: password.value,
  });
  localStorage.setItem("token", res.data.token);
  alert("Connecté !");
};
</script>

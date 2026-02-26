<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const emailInput = ref('')

async function handleLogin() {
  if (!emailInput.value.trim()) return
  await userStore.login(emailInput.value.trim())
  emailInput.value = ''
}
</script>

<template>
  <div class="login-widget">

    <!-- Show this when the user is NOT logged in -->
    <div v-if="!userStore.isLoggedIn">
      <h2>Login</h2>
      <p class="subtitle">Enter your email to identify yourself</p>

      <input
          type="email"
          v-model="emailInput"
          placeholder="your@email.com"
      />

      <p v-if="userStore.errorMessage" class="error">{{ userStore.errorMessage }}</p>

      <button @click="handleLogin" :disabled="userStore.isLoading">
        {{ userStore.isLoading ? 'Logging in...' : 'Login' }}
      </button>
    </div>

    <!-- Show this when the user IS logged in -->
    <div v-else>
      <h2>Welcome, {{ userStore.username }}!</h2>
      <p class="subtitle">Logged in as {{ userStore.email }}</p>
      <button @click="userStore.logout">Logout</button>
    </div>

  </div>
</template>

<style scoped>
.login-widget {
  width: 500px;
  margin: 20px auto;
  padding: 15px;
  background: #fff;
  border: 1px solid #eee;
}

.login-widget h2 {
  margin-bottom: 4px;
  font-size: 16px;
  font-weight: 600;
  color: #222;
  text-align: center;
}

.subtitle {
  text-align: center;
  font-size: 13px;
  color: #888;
  margin-bottom: 10px;
}

.login-widget input {
  width: 100%;
  margin-bottom: 8px;
  padding: 6px;
  font-size: 14px;
  border: 1px solid #ccc;
  outline: none;
  box-sizing: border-box;
}

.login-widget button {
  padding: 10px;
  margin: 5px;
  border-radius: 6px;
  font-family: sans-serif;
  color: #444;
  background: #f6f6f6;
  border: 1px solid #e0e0e0;
  cursor: pointer;
}

.login-widget button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error {
  color: rebeccapurple;
  font-size: 13px;
  margin-bottom: 6px;
}
</style>
<script setup lang="ts">
import { useUserStore } from '@/stores/userStore'
const year = new Date().getFullYear()
const userStore = useUserStore()
</script>

<template>
  <div id="app">
    <header class="header">
      
      <div class="title">
        Julian's cool game
      </div>
      
      <nav>
        <router-link class="router-button" to="/">Home</router-link>
        <router-link class="router-button" to="/contact">Contact</router-link>
        <!-- Show this when the user IS logged in -->
        <span class="user-badge" v-if="userStore.isLoggedIn">
          👤 {{ userStore.username }}
        </span>
        <!-- Show this when the user is NOT logged in -->
        <span class="user-badge guest" v-else>
          👤 Guest
        </span>
      </nav>
    </header>
    <main>
      <router-view></router-view>
    </main>
    <footer class="footer">
      <p>© {{ year }} Julian's cool game. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>

  #app {
    min-height: 90vh;
    display: flex;
    flex-direction: column;
    padding-bottom: 70px;
  }
  
  main {
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow-y: auto;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: white;
    border-bottom: 1px solid #eee;
  }

  .title {
    font-size: 40px;
    color: #222;
  } 

  .router-button {
    padding: 10px 10px;
    margin: 5px 5px;
    border-radius: 6px;
    text-decoration: none;
    font-family: sans-serif;
    color: #444;
    background: #f6f6f6;
    border: 1px solid #e0e0e0;
  }

  .user-badge {
    padding: 10px 10px;
    margin: 5px 5px;
    border-radius: 6px;
    font-family: sans-serif;
    font-size: 14px;
    color: #444;
    background: #eef6ee;
    border: 1px solid #c3e0c3;
  }

  .user-badge.guest {
    background: #f6f6f6;
    border: 1px solid #e0e0e0;
    color: #aaa;
  }

  .footer {
    padding: 20px;
    background: #fafafa;
    border-top: 1px solid #eee;
    text-align: center;
    color: #777;
    
    width: 100%;
    
    position: fixed;
    bottom: 0px;
  }
  
</style>

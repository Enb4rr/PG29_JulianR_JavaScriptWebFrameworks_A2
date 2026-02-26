<script setup lang="ts">
import { onMounted } from "vue";
import { useLeaderboardStore } from "@/stores/leaderboardStore";

const leaderboardStore = useLeaderboardStore();

onMounted(() => {
  leaderboardStore.fetchLeaderboard();
});
</script>

<template>
  <div class="leaderboard-summary">
    <h2>Leaderboard</h2>

    <!-- Show only if is loading -->
    <p v-if="leaderboardStore.isLoading" class="status">Loading...</p>
    <!-- Show only if there is an error -->
    <p v-else-if="leaderboardStore.errorMessage" class="error">
      {{ leaderboardStore.errorMessage }}
    </p>

    <!-- Else, show the table content -->
    <table v-else>
      <thead>
      <tr>
        <th>#</th>
        <th>Player</th>
        <th>Score</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(item, index) in leaderboardStore.entries" :key="item.id">
        <td>{{ index + 1 }}</td>
        <td>{{ item.player }}</td>
        <td>{{ item.score }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>

.leaderboard-summary {
  width: 500px;
  margin: 20px auto;
  padding: 15px;

  background: #fff;
  border: 1px solid #eee;
}

.leaderboard-summary h2 {
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
  color: #222;
  text-align: center;
}

table
{
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th, td {
  padding: 8px;
  border-bottom: 1px solid #e5e5e5;
  text-align: left;
}

th {
  background: #f6f6f6;
  font-weight: 600;
  color: #444;
}

.error 
{
  color: rebeccapurple;
}

</style>
<script setup lang="ts">
import { ref } from "vue";
import { useLeaderboardStore } from "@/stores/leaderboardStore";
import { useUserStore } from "@/stores/userStore";

const leaderboardStore = useLeaderboardStore();
const userStore = useUserStore();

const scoreInput = ref('');
const successMessage = ref('');
const errorMessage = ref('');

async function handleSubmit() {
  successMessage.value = '';
  errorMessage.value = '';

  const score = Number(scoreInput.value);

  if (!scoreInput.value || isNaN(score) || score < 0) {
    errorMessage.value = 'Please enter a valid score.';
    return;
  }

  const result = await leaderboardStore.submitScore(userStore.username, score);

  if (result.success) {
    successMessage.value = 'Score submitted';
    scoreInput.value = '';
  } else {
    errorMessage.value = result.error ?? 'Something went wrong';
  }
}
</script>

<template>
  <div class="submit-score-widget">
    <h1>Submit new score</h1>

    <!-- Only show the form if logged in -->
    <div v-if="userStore.isLoggedIn">
      <p class="player-label">Submitting as: <strong>{{ userStore.username }}</strong></p>

      <div class="submit-score-container">
        <input type="number" v-model="scoreInput" placeholder="Score" min="0" />
        <button @click="handleSubmit">Submit</button>
      </div>

      <p v-if="successMessage" class="success">{{ successMessage }}</p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

    <!-- If not logged in, show a hint instead -->
    <div v-else>
      <p class="hint">Log in to submit your score.</p>
    </div>
  </div>
</template>

<style scoped>

.submit-score-widget {
  width: 500px;
  margin: 20px auto;
  padding: 15px;
  background: #fff;
  border: 1px solid #eee;
}

.submit-score-widget h1 {
  font-size: 15px;
  font-weight: normal;
}

.player-label {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.submit-score-container {
  display: flex;
}

.submit-score-container button {
  padding: 10px;
  margin: 5px;
  border-radius: 6px;
  font-family: sans-serif;
  color: #444;
  background: #f6f6f6;
  border: 1px solid #e0e0e0;
  cursor: pointer;
}

.submit-score-container input {
  width: 100%;
  margin: 5px;
  padding: 6px;
  font-size: 14px;
  border: 1px solid #ccc;
  outline: none;
}

.success { color: green; font-size: 13px; }
.error { color: rebeccapurple; font-size: 13px; }
.hint { font-size: 13px; color: #aaa; }

</style>
<script setup lang="ts">
  import LeaderboardSummaryWidget from "@/components/LeaderboardSummaryWidget.vue";
  import SubmitScore from "@/components/SubmitScoreWidget.vue";
  import DescriptionWidget from "@/components/DescriptionWidget.vue";
  import LoginWidget from "@/components/LoginWidget.vue";
</script>

<template>
  <div class="landing-page">
    <DescriptionWidget />
    <LoginWidget />
    <LeaderboardSummaryWidget />
    <SubmitScore />
  </div>
</template>

<style scoped>
  .landing-page {
    font-family: sans-serif;
    text-align: center;
    margin-top: 10px;
  }
</style>
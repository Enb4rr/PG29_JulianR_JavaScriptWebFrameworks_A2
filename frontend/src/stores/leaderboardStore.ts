import { ref } from 'vue'
import { defineStore } from 'pinia'

// Leaderboard item type data
type LeaderboardItem = {
    id: number
    player: string
    score: number
}

export const useLeaderboardStore = defineStore('leaderboard', () => {

    const entries = ref<LeaderboardItem[]>([])
    const isLoading = ref(false)
    const errorMessage = ref('')

    // Fetch leaderboard data
    async function fetchLeaderboard() {
        isLoading.value = true
        errorMessage.value = ''

        try {
            // Fetch leaderboard data
            const response = await fetch('/api/leaderboard')

            // Handle response
            if (!response.ok) throw new Error(`Server error ${response.status}`)

            // Save values
            entries.value = await response.json()
        } catch (error: any) {
            errorMessage.value = error?.message ?? 'Unknown error'
        } finally {
            isLoading.value = false
        }
    }

    // Submit score
    async function submitScore(player: string, score: number) {
        try {
            // Try submit
            const response = await fetch('/api/leaderboard', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ player, score }),
            })

            // Handle response
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error ?? 'Failed to submit score')
            }

            // Update data in store
            await fetchLeaderboard()
            return { success: true }

        } catch (error: any) {
            return { success: false, error: error?.message ?? 'Unknown error' }
        }
    }

    return { entries, isLoading, errorMessage, fetchLeaderboard, submitScore }
})
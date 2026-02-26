import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {

    // Values
    const username = ref('')
    const email = ref('')
    const userId = ref('')
    const isLoggedIn = ref(false)
    const isLoading = ref(false)
    const errorMessage = ref('')

    // Log in Function
    async function login(emailInput: string) {
        isLoading.value = true
        errorMessage.value = ''

        try {
            // Try to log in
            const response = await fetch(`/api/login?email=${encodeURIComponent(emailInput)}`)

            // Handle response
            if (!response.ok) {
                const data = await response.json()
                errorMessage.value = data.error ?? 'Login failed'
                return
            }

            // Assign log in values
            const data = await response.json()
            username.value = data.username
            email.value = data.email
            userId.value = data.userId
            isLoggedIn.value = true

        } catch (error) {
            errorMessage.value = 'Could not connect to server'
        } finally {
            isLoading.value = false
        }
    }

    // Log out
    function logout() {
        
        // Clean log in values
        username.value = ''
        email.value = ''
        userId.value = ''
        isLoggedIn.value = false
        errorMessage.value = ''
    }

    return { username, email, userId, isLoggedIn, isLoading, errorMessage, login, logout }
})
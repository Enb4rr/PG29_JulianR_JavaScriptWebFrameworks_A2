<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')
const message = ref('')

const successMessage = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

// If the user is already logged in, pre-fill their email
if (userStore.isLoggedIn) {
  email.value = userStore.email
}

async function handleSubmit() {
  successMessage.value = ''
  errorMessage.value = ''

  // Validation
  if (!firstName.value.trim()) {
    errorMessage.value = 'First name is required.'
    return
  }
  if (!email.value.trim()) {
    errorMessage.value = 'Email is required.'
    return
  }
  if (!email.value.includes('@')) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }
  if (!message.value.trim()) {
    errorMessage.value = 'Message is required.'
    return
  }

  isSubmitting.value = true

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        message: message.value.trim(),
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      errorMessage.value = data.error ?? 'Something went wrong.'
      return
    }

    successMessage.value = 'Message sent successfully!'

    // Clear the form after success
    firstName.value = ''
    lastName.value = ''
    email.value = ''
    phone.value = ''
    message.value = ''

  } catch (error) {
    errorMessage.value = 'Could not connect to server.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="contact-widget">
    <h2>Contact</h2>

    <input type="text" v-model="firstName" placeholder="First name *" />
    <input type="text" v-model="lastName" placeholder="Last name" />
    <input type="email" v-model="email" placeholder="Email *" />
    <input type="tel" v-model="phone" placeholder="Phone number" />
    <textarea v-model="message" placeholder="Your message *" rows="4"></textarea>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <p v-if="successMessage" class="success">{{ successMessage }}</p>

    <button @click="handleSubmit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Sending...' : 'Submit' }}
    </button>
  </div>
</template>

<style scoped>
.contact-widget {
  width: 300px;
  margin: 20px auto;
  padding: 30px;
  background: #fff;
  border: 1px solid #eee;
}

.contact-widget h2 {
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
  color: #222;
  text-align: center;
}

.contact-widget input,
.contact-widget textarea {
  width: 100%;
  margin-bottom: 8px;
  padding: 6px;
  font-size: 14px;
  border: 1px solid #ccc;
  outline: none;
  font-family: sans-serif;
  box-sizing: border-box;
}

.contact-widget textarea {
  resize: vertical;
}

.contact-widget button {
  padding: 10px;
  margin: 5px;
  border-radius: 6px;
  font-family: sans-serif;
  color: #444;
  background: #f6f6f6;
  border: 1px solid #e0e0e0;
  cursor: pointer;
}

.contact-widget button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error { color: rebeccapurple; font-size: 13px; margin-bottom: 6px; }
.success { color: green; font-size: 13px; margin-bottom: 6px; }
</style>
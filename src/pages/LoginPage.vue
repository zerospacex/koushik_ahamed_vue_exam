<template>
  <q-page class="flex flex-center" :class="$q.dark.isActive ? 'bg-grey-12' : 'bg-grey-2'">
    <q-card
      class="q-pa-lg"
      style="width: 380px"
      :class="$q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-black'"
    >
      <!-- TITLE -->
      <q-card-section>
        <div class="text-h6 text-center">Restaurant POS</div>
      </q-card-section>

      <!-- LOGIN FORM -->
      <q-card-section v-if="!showRegister">
        <q-input
          v-model="login.email"
          label="Email"
          type="email"
          dense
          outlined
          :color="$q.dark.isActive ? 'white' : 'primary'"
        />
        <q-input
          v-model="login.password"
          label="Password"
          type="password"
          dense
          class="q-mt-sm"
          outlined
          :color="$q.dark.isActive ? 'white' : 'primary'"
        />

        <q-btn label="Login" color="primary" class="full-width q-mt-md" @click="handleLogin" />

        <div class="text-center q-mt-sm">
          <q-btn flat label="Register" color="secondary" @click="showRegister = true" />
        </div>
      </q-card-section>

      <!-- REGISTER CARD (SAME VIEW) -->
      <RegisterCard v-if="showRegister" @close="showRegister = false" />
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import RegisterCard from 'components/RegisterCard.vue'

const router = useRouter()
const $q = useQuasar()
const showRegister = ref(false)

const login = ref({
  email: '',
  password: '',
})

// LOGIN HANDLER
const handleLogin = () => {
  const users = JSON.parse(localStorage.getItem('users')) || []

  const validUser = users.find(
    (u) => u.email === login.value.email && u.password === login.value.password,
  )

  if (!validUser) {
    alert('Invalid email or password')
    return
  }

  // Save logged-in user
  localStorage.setItem('currentUser', JSON.stringify(validUser))

  // Redirect to Restaurant Setup if no active restaurant
  const activeRestaurantId = localStorage.getItem('activeRestaurantId')
  if (!activeRestaurantId) {
    router.push('/restaurant')
  } else {
    router.push('/items') // Default page after login if restaurant exists
  }
}
</script>

<style scoped>
/* Optional: make card shadow more visible in dark mode */
.q-dark .q-card {
  box-shadow: 0 2px 10px rgba(255, 255, 255, 0.1);
}
</style>

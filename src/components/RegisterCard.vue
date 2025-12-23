<template>
  <q-card-section>
    <div class="text-h6 text-center">Register</div>

    <q-input v-model="form.name" label="Name" dense />
    <q-input v-model="form.email" label="Email" dense class="q-mt-sm" />
    <q-input v-model="form.phone" label="Phone" dense class="q-mt-sm" />
    <q-input v-model="form.password" label="Password" type="password" dense class="q-mt-sm" />
    <q-input
      v-model="form.confirmPassword"
      label="Confirm Password"
      type="password"
      dense
      class="q-mt-sm"
    />

    <q-btn label="Register" color="primary" class="full-width q-mt-md" @click="registerUser" />

    <q-btn
      flat
      label="Back to Login"
      color="secondary"
      class="full-width q-mt-sm"
      @click="$emit('close')"
    />
  </q-card-section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
})

const registerUser = () => {
  if (form.value.password !== form.value.confirmPassword) {
    alert('Passwords do not match')
    return
  }

  const users = JSON.parse(localStorage.getItem('users')) || []

  if (users.some((u) => u.email === form.value.email)) {
    alert('User already registered')
    return
  }

  users.push({
    name: form.value.name,
    email: form.value.email,
    phone: form.value.phone,
    password: form.value.password,
  })

  localStorage.setItem('users', JSON.stringify(users))
  alert('Registration successful')
}
</script>

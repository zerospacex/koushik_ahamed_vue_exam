<template>
  <q-page class="q-pa-md">
    <div class="text-h6 text-center q-mb-md">Restaurant Setup</div>

    <q-card class="q-pa-md q-mb-md">
      <q-input v-model="form.name" label="Restaurant Name" dense class="q-mb-sm" />
      <q-input v-model="form.address" label="Address" dense class="q-mb-sm" />
      <q-input v-model="form.phone" label="Phone Number" dense class="q-mb-sm" />
      <q-input
        v-model="form.branches"
        label="Branch Names (comma separated)"
        dense
        class="q-mb-sm"
      />

      <q-uploader
        label="Upload Logo"
        :url="null"
        auto-upload="false"
        @added="onLogoAdded"
        class="q-mb-sm"
      />

      <div class="flex justify-end">
        <q-btn color="primary" label="Save Restaurant" @click="saveRestaurant" />
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { setActiveRestaurant } from 'stores/restaurantStore'

const router = useRouter()

const form = ref({
  name: '',
  address: '',
  phone: '',
  branches: '',
  logo: '',
})

// Handle logo upload
const onLogoAdded = (files) => {
  if (files.length > 0) {
    const reader = new FileReader()
    reader.onload = (e) => {
      form.value.logo = e.target.result
    }
    reader.readAsDataURL(files[0])
  }
}

// Save restaurant and activate it
const saveRestaurant = () => {
  if (!form.value.name) {
    alert('Restaurant Name required')
    return
  }

  const restaurant = {
    id: Date.now(),
    ...form.value,
  }

  setActiveRestaurant(restaurant)
  alert('Restaurant saved and activated!')

  // Redirect to Items page after setup
  router.push('/items')
}
</script>

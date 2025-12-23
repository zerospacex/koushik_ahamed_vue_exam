<template>
  <q-layout view="lHh Lpr lFf">
    <!-- HEADER -->
    <q-header elevated :class="$q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-black'">
      <q-toolbar>
        <!-- Logo -->
        <q-avatar square size="40px" class="q-mr-sm" v-if="activeRestaurant?.logo">
          <img :src="activeRestaurant.logo" />
        </q-avatar>

        <q-toolbar-title>
          {{ activeRestaurant?.name || 'Restaurant POS' }}
        </q-toolbar-title>

        <!-- Navigation Buttons -->
        <div class="q-gutter-sm">
          <q-btn
            flat
            label="Restaurant"
            to="/restaurant"
            :color="$q.dark.isActive ? 'white' : 'black'"
          />
          <q-btn flat label="Items" to="/items" :color="$q.dark.isActive ? 'white' : 'black'" />
          <q-btn flat label="Orders" to="/orders" :color="$q.dark.isActive ? 'white' : 'black'" />
          <q-btn
            flat
            label="Invoices"
            to="/invoice"
            :color="$q.dark.isActive ? 'white' : 'black'"
          />
        </div>

        <!-- Theme Switcher -->
        <q-toggle
          v-model="isDark"
          dense
          color="primary"
          label="Dark Mode"
          class="q-ml-md"
          @update:model-value="toggleTheme"
        />
      </q-toolbar>
    </q-header>

    <!-- PAGE CONTENT -->
    <q-page-container :class="$q.dark.isActive ? 'bg-grey-9 text-white' : 'bg-grey-2 text-black'">
      <router-view />
    </q-page-container>

    <!-- FOOTER -->
    <q-footer
      :class="$q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-black'"
      class="text-center"
    >
      &copy; {{ new Date().getFullYear() }} Restaurant POS
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { activeRestaurant } from 'stores/restaurantStore'

const $q = useQuasar()
const isDark = ref(localStorage.getItem('darkMode') === 'true')

// Apply dark mode globally on load
$q.dark.set(isDark.value)

// Toggle theme
const toggleTheme = () => {
  $q.dark.set(isDark.value)
  localStorage.setItem('darkMode', isDark.value)
}
</script>

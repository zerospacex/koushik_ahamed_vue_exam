<template>
  <q-page class="q-pa-md">
    <div class="text-h6 text-center q-mb-md">Manage Items</div>

    <!-- Search Items -->
    <q-input v-model="search" label="Search Items" dense debounce="300" outlined class="q-mb-md" />

    <div class="row q-gutter-md justify-center">
      <div class="col-12 col-md-6 col-lg-5">
        <!-- Add Item Form -->
        <q-card :flat="isDark" :bordered="!isDark" class="q-pa-md q-mb-md">
          <q-input v-model="newItem.name" label="Item Name" dense class="q-mb-sm" />
          <q-input v-model="newItem.category" label="Category" dense class="q-mb-sm" />
          <q-input
            v-model.number="newItem.price"
            label="Price"
            dense
            type="number"
            class="q-mb-sm"
          />
          <q-btn color="primary" label="Add Item" @click="addItem" />
        </q-card>

        <!-- Items List -->
        <q-card :flat="isDark" :bordered="!isDark" class="q-pa-md">
          <div class="text-subtitle1 q-mb-sm">Items List</div>
          <q-list bordered padding>
            <q-item v-for="(item, index) in filteredItems" :key="index">
              <q-item-section>
                {{ item.name }} - {{ item.category }} - ${{ item.price.toFixed(2) }}
              </q-item-section>
              <q-item-section side>
                <q-btn dense flat icon="delete" color="negative" @click="deleteItem(index)" />
              </q-item-section>
            </q-item>
            <q-item v-if="filteredItems.length === 0">
              <q-item-section>No items found</q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const isDark = ref($q.dark.isActive)

const search = ref('')
const items = ref([])
const newItem = ref({ name: '', category: '', price: 0 })
const activeRestaurantId = localStorage.getItem('activeRestaurantId')

// Load items for active restaurant
onMounted(() => {
  const allItems = JSON.parse(localStorage.getItem('items')) || []
  items.value = allItems.filter((i) => i.restaurantId == activeRestaurantId)
})

// Filter items based on search
const filteredItems = computed(() => {
  if (!search.value) return items.value
  return items.value.filter(
    (i) =>
      i.name.toLowerCase().includes(search.value.toLowerCase()) ||
      i.category.toLowerCase().includes(search.value.toLowerCase()),
  )
})

// Add new item
const addItem = () => {
  if (!newItem.value.name || !newItem.value.price) {
    alert('Name and Price required')
    return
  }
  const allItems = JSON.parse(localStorage.getItem('items')) || []
  allItems.push({ ...newItem.value, restaurantId: activeRestaurantId })
  localStorage.setItem('items', JSON.stringify(allItems))
  items.value.push({ ...newItem.value, restaurantId: activeRestaurantId })
  newItem.value = { name: '', category: '', price: 0 }
}

// Delete item
const deleteItem = (index) => {
  const allItems = JSON.parse(localStorage.getItem('items')) || []
  const filtered = allItems.filter((i) => i.restaurantId == activeRestaurantId)
  allItems.splice(allItems.indexOf(filtered[index]), 1)
  localStorage.setItem('items', JSON.stringify(allItems))
  items.value.splice(index, 1)
}
</script>

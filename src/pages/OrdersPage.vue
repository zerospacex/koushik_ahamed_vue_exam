<template>
  <q-page class="q-pa-md">
    <div class="text-h6 text-center q-mb-md">Create Order</div>

    <!-- Search Available Items -->
    <q-input
      v-model="orderSearch"
      label="Search items"
      dense
      debounce="300"
      outlined
      class="q-mb-md"
    />

    <div class="row q-gutter-md justify-center">
      <!-- Available Items -->
      <div class="col-12 col-md-6 col-lg-5">
        <q-card :flat="isDark" :bordered="!isDark" class="q-pa-md q-mb-md">
          <div class="text-subtitle1 q-mb-sm">Available Items</div>
          <q-list bordered padding>
            <q-item v-for="(item, index) in filteredItems" :key="index" clickable>
              <q-item-section>{{ item.name }} - ${{ item.price.toFixed(2) }}</q-item-section>
              <q-item-section side>
                <q-btn dense flat icon="add" color="primary" @click="addToCart(item)" />
              </q-item-section>
            </q-item>
            <q-item v-if="filteredItems.length === 0">
              <q-item-section>No items found</q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>

      <!-- Cart & Customer Info -->
      <div class="col-12 col-md-6 col-lg-5">
        <q-card :flat="isDark" :bordered="!isDark" class="q-pa-md">
          <div class="text-subtitle1 q-mb-sm">Cart</div>
          <q-list bordered padding>
            <q-item v-for="(item, index) in cart" :key="index">
              <q-item-section>{{ item.name }} - ${{ item.price.toFixed(2) }}</q-item-section>
              <q-item-section side>
                <q-btn dense flat icon="remove" color="negative" @click="removeFromCart(index)" />
              </q-item-section>
            </q-item>
            <q-item v-if="cart.length === 0">
              <q-item-section>No items in cart</q-item-section>
            </q-item>
          </q-list>

          <q-input v-model="customer.name" label="Customer Name" dense class="q-mt-sm" />
          <q-input v-model="customer.phone" label="Phone Number" dense class="q-mt-sm" />
          <q-input v-model="customer.table" label="Table Number" dense class="q-mt-sm" />
          <q-input v-model="customer.seat" label="Seat Number" dense class="q-mt-sm" />

          <div class="q-mt-md flex justify-end">
            <q-btn color="primary" label="Submit Order" @click="submitOrder" />
            <q-btn color="secondary" label="Clear Cart" flat @click="clearCart" class="q-ml-sm" />
          </div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const isDark = ref($q.dark.isActive)

const router = useRouter()
const cart = ref([])
const customer = ref({ name: '', phone: '', table: '', seat: '' })
const items = ref([])
const orderSearch = ref('')
const activeRestaurantId = localStorage.getItem('activeRestaurantId')

onMounted(() => {
  if (!activeRestaurantId) {
    alert('Set up a restaurant first!')
    router.push('/restaurant')
    return
  }
  const allItems = JSON.parse(localStorage.getItem('items')) || []
  items.value = allItems.filter((i) => i.restaurantId == activeRestaurantId)
})

// Filter available items
const filteredItems = computed(() => {
  if (!orderSearch.value) return items.value
  return items.value.filter(
    (i) =>
      i.name.toLowerCase().includes(orderSearch.value.toLowerCase()) ||
      i.category.toLowerCase().includes(orderSearch.value.toLowerCase()),
  )
})

// Cart operations
const addToCart = (item) => cart.value.push(item)
const removeFromCart = (index) => cart.value.splice(index, 1)
const clearCart = () => {
  cart.value = []
  customer.value = { name: '', phone: '', table: '', seat: '' }
}

// Submit order
const submitOrder = () => {
  if (!cart.value.length) {
    alert('Cart is empty')
    return
  }
  if (!customer.value.name || !customer.value.phone) {
    alert('Customer Name & Phone required')
    return
  }

  const allOrders = JSON.parse(localStorage.getItem('orders')) || []
  allOrders.push({
    id: Date.now(),
    restaurantId: activeRestaurantId,
    customer: { ...customer.value },
    items: [...cart.value],
    timestamp: new Date().toISOString(),
  })
  localStorage.setItem('orders', JSON.stringify(allOrders))
  clearCart()
  alert('Order submitted!')
  router.push('/invoice')
}
</script>

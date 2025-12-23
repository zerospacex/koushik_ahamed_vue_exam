<template>
  <q-page class="q-pa-md">
    <div class="text-h6 text-center q-mb-md">Invoices</div>

    <!-- Search Orders -->
    <q-input v-model="search" label="Search Orders" dense debounce="300" outlined class="q-mb-md" />

    <div class="row q-gutter-md justify-center">
      <div class="col-12 col-md-8 col-lg-6">
        <!-- Order Cards -->
        <q-card
          v-for="order in filteredOrders"
          :key="order.id"
          class="q-pa-md q-mb-md"
          :flat="isDark"
          :bordered="!isDark"
        >
          <div class="text-subtitle1">Customer: {{ order.customer.name }}</div>
          <div>Phone: {{ order.customer.phone }}</div>
          <div>Table: {{ order.customer.table }}, Seat: {{ order.customer.seat }}</div>
          <div>Items:</div>
          <ul>
            <li v-for="(item, idx) in order.items" :key="idx">
              {{ item.name }} - ${{ item.price.toFixed(2) }}
            </li>
          </ul>
          <div>Total: ${{ order.items.reduce((a, b) => a + b.price, 0).toFixed(2) }}</div>

          <div class="q-mt-sm flex justify-end">
            <q-btn flat label="Print" color="primary" @click="printOrder(order)" class="q-ml-sm" />
            <q-btn
              flat
              label="Download"
              color="secondary"
              @click="downloadOrder(order)"
              class="q-ml-sm"
            />
          </div>
        </q-card>

        <div v-if="filteredOrders.length === 0" class="text-center q-pa-md">No orders found</div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const isDark = ref($q.dark.isActive)

const orders = ref([])
const search = ref('')
const activeRestaurantId = localStorage.getItem('activeRestaurantId')

onMounted(() => {
  if (!activeRestaurantId) {
    alert('Set up a restaurant first!')
    return
  }
  const allOrders = JSON.parse(localStorage.getItem('orders')) || []
  orders.value = allOrders.filter((o) => o.restaurantId == activeRestaurantId)
})

// Filtered orders based on search input
const filteredOrders = computed(() => {
  if (!search.value) return orders.value
  return orders.value.filter((o) =>
    o.customer.name.toLowerCase().includes(search.value.toLowerCase()),
  )
})

// Download order as text
const downloadOrder = (order) => {
  const data = `
Customer: ${order.customer.name}
Phone: ${order.customer.phone}
Table: ${order.customer.table}
Seat: ${order.customer.seat}
Items:
${order.items.map((i) => `${i.name} - $${i.price.toFixed(2)}`).join('\n')}
Total: $${order.items.reduce((a, b) => a + b.price, 0).toFixed(2)}
  `
  const blob = new Blob([data], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `invoice-${order.id}.txt`
  link.click()
  URL.revokeObjectURL(url)
}

// Print order
const printOrder = (order) => {
  const printContent = `
Customer: ${order.customer.name}
Phone: ${order.customer.phone}
Table: ${order.customer.table}
Seat: ${order.customer.seat}
Items:
${order.items.map((i) => `${i.name} - $${i.price.toFixed(2)}`).join('\n')}
Total: $${order.items.reduce((a, b) => a + b.price, 0).toFixed(2)}
  `
  const newWindow = window.open('', '', 'width=600,height=600')
  newWindow.document.write('<pre>' + printContent + '</pre>')
  newWindow.document.close()
  newWindow.print()
}
</script>

// src/stores/restaurantStore.js
import { ref } from 'vue'

export const activeRestaurant = ref(
  JSON.parse(localStorage.getItem('restaurants'))?.find(
    (r) => r.id == localStorage.getItem('activeRestaurantId'),
  ) || null,
)

export function setActiveRestaurant(restaurant) {
  activeRestaurant.value = restaurant
  localStorage.setItem('activeRestaurantId', restaurant.id)
  const restaurants = JSON.parse(localStorage.getItem('restaurants')) || []
  const index = restaurants.findIndex((r) => r.id === restaurant.id)
  if (index === -1) restaurants.push(restaurant)
  localStorage.setItem('restaurants', JSON.stringify(restaurants))
}

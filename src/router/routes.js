const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/LoginPage.vue') },
      { path: 'restaurant', component: () => import('pages/RestaurantPage.vue') },
      { path: 'items', component: () => import('pages/ItemsPage.vue') },
      { path: 'orders', component: () => import('pages/OrdersPage.vue') },
      { path: 'invoice', component: () => import('pages/InvoicePage.vue') },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes

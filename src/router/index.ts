import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { requireStaffAuth } from './guards'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: AdminLayout,
      beforeEnter: requireStaffAuth,
      children: [
        { path: '', component: () => import('@/pages/AdminDashboardPage.vue') },
        { path: 'bookings', component: () => import('@/pages/AdminBookingsPage.vue') },
        { path: 'bookings/:id', component: () => import('@/pages/AdminBookingDetailsPage.vue') },
        { path: 'customers', component: () => import('@/pages/AdminCustomersPage.vue') },
        { path: 'customers/:id', component: () => import('@/pages/AdminCustomerDetailsPage.vue') },
        { path: 'drivers', component: () => import('@/pages/AdminDriversPage.vue') },
        { path: 'drivers/:id', component: () => import('@/pages/AdminDriverDetailsPage.vue') },
        { path: 'quotes', component: () => import('@/pages/AdminQuotesPage.vue') },
        { path: 'quotes/:id', component: () => import('@/pages/AdminQuoteDetailsPage.vue') },
        { path: 'live-deliveries', component: () => import('@/pages/AdminLiveDeliveriesPage.vue') },
        { path: 'services', component: () => import('@/pages/AdminServicesPage.vue') },
        { path: 'pricing', component: () => import('@/pages/AdminPricingPage.vue') },
        { path: 'coverage', component: () => import('@/pages/AdminCoveragePage.vue') },
        { path: 'reviews', component: () => import('@/pages/AdminReviewsPage.vue') },
        {
          path: 'contact-requests',
          component: () => import('@/pages/AdminContactRequestsPage.vue'),
        },
        { path: 'team', component: () => import('@/pages/AdminTeamPage.vue') },
        { path: 'settings', component: () => import('@/pages/AdminSettingsPage.vue') },
        { path: 'audit-logs', component: () => import('@/pages/AdminAuditLogsPage.vue') },
        { path: 'profile', component: () => import('@/pages/profile/AdminProfilePage.vue') },
        {
          path: 'settings/account',
          component: () => import('@/pages/settings/AdminAccountSettingsPage.vue'),
        },
        {
          path: 'settings/security',
          component: () => import('@/pages/settings/AdminSecuritySettingsPage.vue'),
        },
        {
          path: 'settings/notifications',
          component: () => import('@/pages/settings/AdminNotificationSettingsPage.vue'),
        },
      ],
    },
    {
      path: '/login',
      component: AuthLayout,
      children: [
        { path: '', name: 'admin-login', component: () => import('@/pages/AdminLoginPage.vue') },
      ],
    },
  ],
})

export default router

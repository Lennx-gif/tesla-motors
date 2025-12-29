import type { NavigationItem } from '../types';

/**
 * Navigation items configuration based on design requirements
 */
export const NAVIGATION_ITEMS: NavigationItem[] = [
  // DASHBOARD
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/',
    group: 'DASHBOARD',
    requiresAuth: true,
  },

  // ACCOUNT GROUP (Main Actions)
  {
    id: 'recharge',
    label: 'Recharge',
    icon: 'CreditCard',
    path: '/deposit', // Keeping path for compatibility
    group: 'ACCOUNT',
    requiresAuth: true,
  },
  {
    id: 'withdraw',
    label: 'Withdraw',
    icon: 'Banknote',
    path: '/cashout', // Keeping path for compatibility
    group: 'ACCOUNT',
    requiresAuth: true,
  },
  {
    id: 'encryption-key',
    label: 'Encryption Key',
    icon: 'Key',
    path: '/profile', // Linking to profile for now as placeholder
    group: 'ACCOUNT',
    requiresAuth: true,
  },
  {
    id: 'transfer-funds',
    label: 'Transfer Funds',
    icon: 'ArrowLeftRight',
    path: '/transfer',
    group: 'ACCOUNT',
    requiresAuth: true,
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'User',
    path: '/profile',
    group: 'ACCOUNT',
    requiresAuth: true,
  },
  {
    id: 'favour',
    label: 'Favour',
    icon: 'Heart',
    path: '/favour',
    group: 'ACCOUNT',
    requiresAuth: true,
  },

  // MANAGEMENT GROUP
  {
    id: 'whatsapp-upload',
    label: 'Whatsapp Upload',
    icon: 'Upload',
    path: '/whatsapp-upload',
    group: 'MANAGEMENT',
    requiresAuth: true,
  },
  {
    id: 'users-list',
    label: 'Users List',
    icon: 'Users',
    path: '/users',
    group: 'MANAGEMENT',
    requiresAuth: true,
  },
  {
    id: 'package',
    label: 'Package',
    icon: 'Package',
    path: '/package',
    group: 'MANAGEMENT',
    requiresAuth: true,
  },

  // SYSTEM GROUP
  {
    id: 'download-app',
    label: 'Download App',
    icon: 'Download',
    path: '/download',
    group: 'SYSTEM',
    requiresAuth: true,
  },
  {
    id: 'verified-seller',
    label: 'Verified Seller',
    icon: 'ShieldCheck',
    path: '/verified-seller',
    group: 'SYSTEM',
    requiresAuth: true,
  },
  {
    id: 'clearance',
    label: 'Clearance',
    icon: 'CheckCircle',
    path: '/clearance',
    group: 'SYSTEM',
    requiresAuth: true,
  },

  // SESSION GROUP
  {
    id: 'logout',
    label: 'Logout',
    icon: 'LogOut',
    path: '/logout',
    group: 'SESSION',
    requiresAuth: true,
  },
];

/**
 * Navigation groups for organizing menu items
 */
export const NAVIGATION_GROUPS = {
  DASHBOARD: 'Main',
  ACCOUNT: 'Account',
  MANAGEMENT: 'Management',
  SYSTEM: 'System',
  SESSION: 'Session',
} as const;

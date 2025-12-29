// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

export interface UserInfo {
  id: string;
  name: string;
  email: string;
  isVerified: boolean;
  balances: UserBalances;
}

export interface UserBalances {
  whatsapp: number;
  deposit: number;
  cashback: number;
  account: number;
  netEarnings: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: UserInfo;
  expiresAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserInfo | null;
  token: string | null;
  loading: boolean;
}

export interface UserSession {
  userId: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  isActive: boolean;
}

// ============================================================================
// NAVIGATION TYPES
// ============================================================================

export interface NavigationProps {
  isCollapsed: boolean;
  onToggle: () => void;
  currentPath: string;
  userInfo: UserInfo;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  group?: string;
  requiresAuth: boolean;
}

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// ============================================================================
// COMPONENT PROPS TYPES
// ============================================================================

export interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export interface StatCardProps {
  stat: StatCard;
}

export interface StatCard {
  title: string;
  amount: string;
  color: string;
  icon: string;
}

export interface WhatsappCardProps {
  data: WhatsappCard;
}

export interface WhatsappCard {
  balance: string;
  rank: string;
  verified: boolean;
}

// ============================================================================
// DATA MODELS
// ============================================================================

export interface User {
  id: string;
  email: string;
  name: string;
  password: string; // hashed
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  balances: UserBalances;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ============================================================================
// ERROR TYPES
// ============================================================================

export interface ApiError {
  message: string;
  code: string;
  status: number;
  details?: any;
}

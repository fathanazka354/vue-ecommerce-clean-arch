// ── Product ──────────────────────────────────────────────────
export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number; // untuk tampilkan diskon
  images: string[];
  thumbnail: string;
  category: Category;
  brand: string;
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  parentId: number | null;
}

// ── Cart ─────────────────────────────────────────────────────
export interface CartItem {
  id: string; // uuid lokal — bukan product id
  productId: number;
  product: Product;
  quantity: number;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  couponCode?: string;
  discount: number;
}

// Computed cart summary — bukan di-store, dihitung di composable
export interface CartSummary {
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  itemCount: number;
}

// ── Order / Checkout ─────────────────────────────────────────
export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  notes?: string;
}

export type PaymentMethod = "transfer" | "cod" | "ewallet";

export interface CheckoutPayload {
  cartItems: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  couponCode?: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  status: OrderStatus;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: number;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  subtotal: number;
}

// ── Auth ──────────────────────────────────────────────────────
export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// ── API Response wrappers ─────────────────────────────────────
export interface ApiResponse<T> {
  status: "success" | "error";
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  status: "success" | "error";
  message: string;
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  perPage: number;
  currentPage: number;
  lastPage: number;
  from: number;
  to: number;
}

// ── Shared ────────────────────────────────────────────────────
export type LoadingState = "idle" | "loading" | "success" | "error";

export interface AsyncState<T> {
  data: T | null;
  status: LoadingState;
  error: string | null;
}

// Helper untuk buat AsyncState kosong
export const createAsyncState = <T>(): AsyncState<T> => ({
  data: null,
  status: "idle",
  error: null,
});

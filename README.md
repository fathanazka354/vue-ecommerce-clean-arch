# Vue E-commerce
## Vue 3 + Composition API + Pinia + TypeScript + Axios

---

## Arsitektur

```
src/
├── api/
│   ├── client.ts           ← Axios instance + interceptors + ApiResult + safeRequest
│   └── endpoints/
│       └── index.ts        ← Semua endpoint per domain (product, cart, order, auth)
│
├── types/
│   └── index.ts            ← Semua TypeScript types/interfaces
│
├── stores/                 ← Pinia stores (state global)
│   ├── auth.store.ts
│   ├── product.store.ts
│   ├── cart.store.ts
│   └── order.store.ts
│
├── composables/            ← Reusable logic (thin wrapper atas stores)
│   └── index.ts            ← useApi, useAsync, useProductList, useCart, dll
│
├── router/
│   └── index.ts            ← Routes + navigation guards
│
├── views/                  ← Page-level components (satu per route)
│   ├── home/
│   ├── product/
│   ├── cart/
│   ├── checkout/
│   └── auth/
│
├── components/             ← Reusable UI components
│   ├── ui/                 ← Generic: Button, Input, Spinner, dll
│   ├── layout/             ← Navbar, Footer, Sidebar
│   ├── product/            ← ProductCard, ProductCardSkeleton
│   ├── cart/               ← CartItem, CouponInput
│   └── checkout/           ← AddressForm, PaymentSelector, OrderReview
│
├── utils/
│   └── helpers.ts          ← Pure functions: formatPrice, debounce, dll
│
├── tests/
│   └── unit/stores/        ← Vitest unit tests
│
└── main.ts                 ← Bootstrap: DI (provide API), Pinia, Router
```

---

## Aliran data

```
View (template)
    ↓ memanggil
Composable (useCart, useProductList, dll)
    ↓ thin wrapper atas
Pinia Store (cart.store, product.store, dll)
    ↓ memanggil
API Endpoints (createCartApi, createProductApi)
    ↓ memanggil
safeRequest()
    ↓ wrap error → ApiResult<T>
Axios client (dengan interceptors)
    ↓
Server
```

---

## Konsep kunci yang perlu dijelaskan di interview

### 1. ApiResult vs throw/catch
```typescript
// BURUK — exception bisa diabaikan
try {
  const data = await api.getProducts()
  showList(data)
} catch (e) {
  // lupa handle? tidak ada error dari compiler
}

// BAGUS — ApiResult memaksa handle semua state
const result = await api.products.getProducts()
if (result.ok) {
  showList(result.data)
} else {
  showError(result.error.message)  // wajib ditangani
}
```

### 2. Normalized state di Pinia
```typescript
// BURUK — O(n) lookup setiap render
const products = ref<Product[]>([])
const found = products.value.find(p => p.id === id)  // loop setiap kali

// BAGUS — O(1) lookup
const productMap = shallowRef(new Map<number, Product>())
const found = productMap.value.get(id)  // langsung dapat
```

### 3. Composable sebagai abstraksi
```typescript
// View tidak perlu tahu ada store, ada API, ada pagination
const { products, isLoading, loadMore, setSearch } = useProductList()
// Cukup 1 baris, semua complexity tersembunyi di composable
```

### 4. Provide/Inject untuk DI
```typescript
// main.ts — provide sekali
app.provide(API_KEY, api)

// composable — inject di mana saja
const { api } = useApi()  // tidak ada coupling ke implementasi
// Saat test: provide mock API → semua composable dan store otomatis pakai mock
```

---

## Cara menjalankan
```bash
npm install
cp .env.example .env          # isi VITE_API_BASE_URL
npm run dev                    # development server
npm run test:unit              # unit tests
npm run build                  # production build
npm run typecheck              # TypeScript check
```

---

## Perbandingan dengan stack lain

| Aspek | Vue 3 + Pinia | React + Redux | Angular |
|---|---|---|---|
| State management | Pinia (setup store) | Redux Toolkit / Zustand | NgRx / Services |
| Async state | Composable + ref | RTK Query / React Query | RxJS + async pipe |
| DI | provide/inject | Context API | Angular DI (constructor) |
| Routing | Vue Router 4 | React Router 6 | Angular Router |
| Type safety | TypeScript | TypeScript | TypeScript |
| Reactivity | ref/reactive/computed | useState/useMemo | RxJS |

---

## Kenapa Pinia bukan Vuex?

Vuex 4 punya banyak boilerplate: mutations, actions, dan getters
terpisah padahal semua untuk satu tujuan.
Pinia menghilangkan mutations — kamu langsung ubah state di action.
Setup store Pinia identik dengan Composition API,
sehingga pola yang sama dipakai di component dan store.
Ini yang membuat Pinia menjadi rekomendasi resmi Vue team.
